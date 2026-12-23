import { decodeHTML } from 'entities';
import { XMLParser } from 'fast-xml-parser';

export type Story = { title: string; link: string; time: number | null; image: string | null };
export type Feed = { title: string; stories: Story[] };

type Node = Record<string, unknown>;

const MAX_STORIES = 20;
const MAX_TITLE = 300;
const MAX_RAW_TITLE = 4000;
const MAX_HEAD = 200_000;

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@',
  parseTagValue: false,
  // titles can hold markup, as Atom allows
  stopNodes: ['*.title', '*.description', '*.summary', '*.content', '*.content:encoded'],
});

const list = (value: unknown): unknown[] =>
  value === undefined || value === '' ? [] : Array.isArray(value) ? value : [value];

const node = (value: unknown) => (typeof value === 'object' && value !== null ? value : {}) as Node;

const raw = (value: unknown): string => {
  const [first] = list(value);

  return typeof first === 'object' ? raw(node(first)['#text']) : String(first ?? '');
};

const plain = (value: unknown) => {
  const unwrapped = raw(value)
    .slice(0, MAX_RAW_TITLE)
    .replaceAll(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1');
  const decoded = decodeHTML(decodeHTML(unwrapped).replaceAll(/<[^<>]*>/g, ''));

  return decoded.replaceAll(/\s+/g, ' ').trim().slice(0, MAX_TITLE);
};

function webAddress(value: string, base: string, secure = false) {
  const text = decodeHTML(value.trim());

  if (!text || !URL.canParse(text, base)) {
    return null;
  }

  const { protocol, href } = new URL(text, base);

  return protocol === 'https:' || (protocol === 'http:' && !secure) ? href : null;
}

function linkOf(entry: Node) {
  const links = list(entry.link);
  const page = links.find((link) =>
    ['alternate', undefined].includes(node(link)['@rel'] as string),
  );

  const guid = raw(entry.guid);
  const lasting = node(entry.guid)['@isPermaLink'] !== 'false' && URL.canParse(guid);

  return String(node(page)['@href'] ?? '') || raw(page) || (lasting ? guid : '');
}

function imageOf(entry: Node) {
  const media = [
    ...list(entry['media:thumbnail']),
    ...list(entry['media:content']),
    ...list(node(entry['media:group'])['media:content']),
    ...list(entry.enclosure),
  ].map(node);

  const image = media.find((item) => {
    const type = String(item['@type'] ?? item['@medium'] ?? 'image');

    return item['@url'] && type.startsWith('image');
  });

  return String(image?.['@url'] ?? '');
}

function storyOf(entry: Node, base: string): Story[] {
  const title = plain(entry.title);
  const link = webAddress(linkOf(entry), base);
  const time = Date.parse(
    raw(entry.pubDate ?? entry.published ?? entry['dc:date'] ?? entry.updated),
  );

  return title && link
    ? [
        {
          title,
          link,
          time: Number.isNaN(time) ? null : time,
          image: webAddress(imageOf(entry), base, true),
        },
      ]
    : [];
}

/** Reads RSS 0.9 to 2.0 and Atom. Returns null when the text is neither. */
export function parseFeed(xml: string, base: string): Feed | null {
  const root = node(parser.parse(xml));
  const rdf = node(root['rdf:RDF']);
  const channel = node(node(root.rss).channel ?? rdf.channel ?? root.feed);

  if (!root.rss && !root['rdf:RDF'] && !root.feed) {
    return null;
  }

  const entries = list(channel.item ?? rdf.item ?? channel.entry).slice(0, MAX_STORIES);

  return {
    title: plain(channel.title) || new URL(base).hostname,
    stories: entries.flatMap((entry) => storyOf(node(entry), base)),
  };
}

/** The feed a web page points to, so people can paste the address of a site. */
export function feedLinkIn(html: string, base: string) {
  const links = html.slice(0, MAX_HEAD).match(/<link\b[^<>]*>/gi) ?? [];
  const feed = links.find((link) => /application\/(rss|atom)\+xml/i.test(link));
  const href = feed?.match(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);

  return href ? webAddress(href[1] ?? href[2] ?? href[3] ?? '', base) : null;
}

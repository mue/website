import { edgeCachedFetch, MINUTE } from '@/app/lib/edge-cache';
import { publicUrl } from '@/app/lib/public-url';
import { shortText } from '@/app/lib/request-text';

import { feedLinkIn, parseFeed, type Feed } from './parse-feed';

const TIMEOUT = 8000;
const MAX_BYTES = 3_000_000;

// The sources the extension suggests. Only these are cached, so an address someone typed is never kept.
const SUGGESTED = new Set([
  'https://feeds.bbci.co.uk/news/rss.xml',
  'https://feeds.skynews.com/feeds/rss/home.xml',
  'https://www.theverge.com/rss/index.xml',
  'https://feeds.arstechnica.com/arstechnica/index',
  'https://rss.nytimes.com/services/xml/rss/nyt/World.xml',
  'https://hnrss.org/frontpage',
]);

const headers = { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' };

const answer = (feed: Feed & { url: string }) => Response.json(feed, { headers });

const problem = (error: 'address' | 'unreachable' | 'not_a_feed', status: number) =>
  Response.json({ error }, { status, headers });

async function read(response: Response) {
  const reader = response.body?.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;

  for (let part = await reader?.read(); part && !part.done; part = await reader?.read()) {
    chunks.push(part.value);
    size += part.value.length;

    if (size > MAX_BYTES) {
      await reader?.cancel();
      throw new Error('Feed is too large');
    }
  }

  const bytes = Buffer.concat(chunks);
  const declared = `${response.headers.get('content-type')} ${bytes.subarray(0, 200).toString('latin1')}`;
  const charset = declared.match(/(?:charset|encoding)\s*=\s*["']?([\w-]+)/i)?.[1];

  try {
    return new TextDecoder(charset ?? 'utf-8').decode(bytes);
  } catch {
    return new TextDecoder().decode(bytes);
  }
}

async function load(address: string) {
  const init = {
    signal: AbortSignal.timeout(TIMEOUT),
    headers: {
      Accept: 'application/rss+xml, application/atom+xml, application/xml;q=0.9, text/html;q=0.5',
      'User-Agent': 'Mozilla/5.0 (compatible; MueNews/1.0; +https://muetab.com)',
    },
  };

  const response = SUGGESTED.has(address)
    ? await edgeCachedFetch(address, 10 * MINUTE, init)
    : await fetch(address, { ...init, cache: 'no-store' });

  if (!response.ok) {
    await response.body?.cancel();
    throw new Error(`Feed answered ${response.status}`);
  }

  return { text: await read(response), base: response.url || address };
}

function isPage(text: string) {
  let start = text.search(/\S/);

  while (start >= 0 && text.startsWith('<!--', start)) {
    const end = text.indexOf('-->', start);

    start = end < 0 ? -1 : end + 3;

    while (start >= 0 && /\s/.test(text[start] ?? '')) {
      start += 1;
    }
  }

  return start >= 0 && /^<(?:!doctype html|html)/i.test(text.slice(start, start + 20));
}

/**
 * Reads a news feed for the extension, because most feeds can't be read by a page in the browser.
 * The address comes in the body because request logs keep URLs. Never log or store it.
 */
export async function POST(request: Request) {
  const typed = publicUrl(await shortText(request));

  if (!typed) {
    return problem('address', 400);
  }

  let url = typed.href;

  try {
    let { text, base } = await load(url);

    if (isPage(text)) {
      const found = publicUrl(feedLinkIn(text, base) ?? '');

      if (!found) {
        return problem('not_a_feed', 422);
      }

      url = found.href;
      ({ text, base } = await load(url));
    }

    const feed = isPage(text) ? null : parseFeed(text, base);

    return feed ? answer({ url, ...feed }) : problem('not_a_feed', 422);
  } catch {
    return problem('unreachable', 502);
  }
}

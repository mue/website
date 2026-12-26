import { sitesOf } from '@mue/widget-kit/recipe';

import { MUE_8_IS_OUT, SITE_URL } from '@/app/lib/constants/site';
import {
  describePackContents,
  formatCollectionName,
  getItemCategory,
  getMarketplaceCollections,
  getMarketplaceItem,
  getMarketplaceItems,
  getMarketplaceThemes,
  getMarketplaceTypeLabel,
  getMarketplaceTypeNoun,
  MARKETPLACE_KINDS,
  marketplaceKindPath,
  normalizeTypeForFilter,
  type MarketplaceItemSummary,
  type MarketplaceKind,
  type MarketplaceTheme,
} from '@/app/lib/marketplace';
import { looksOf, partsOf, widgetTitle } from '@/app/lib/setup-words';

const WIDGETS_NEED_MUE_8 = MUE_8_IS_OUT
  ? 'Widgets need Mue 8.'
  : 'Widgets need Mue 8, which isn’t out yet, so nobody can add them today.';

const HOW_TO_ADD = `To add something, [get Mue](${SITE_URL}/download), open Discover in its settings and search for the name.`;

const THEMES_HELP = `To use a theme, open Discover in Mue and choose Themes. ${
  MUE_8_IS_OUT ? 'Themes need Mue 8.' : 'Themes need Mue 8, which isn’t out yet.'
}`;

/** Leaves out where the photos are from, which makers write in the description. */
const tidy = (text: string) =>
  text
    .replace(/\\n/g, '\n')
    .replace(/\bsource:.*$/gim, '')
    .replace(/\s+/g, ' ')
    .trim();

const sentence = (text: string) =>
  text && `${text.charAt(0).toUpperCase()}${text.slice(1)}`.replace(/[^.!?…]$/, '$&.');

const capitalised = (text: string) =>
  text.replace(/[.!?] \p{Ll}/gu, (match) => match.toUpperCase());

/** The list of items has the description only as part of the text to search in. */
function descriptionIn(item: MarketplaceItemSummary) {
  const { search_text: text = '', display_name: name, author = '', type } = item;
  const start = `${name} `.toLowerCase();
  const end = text.lastIndexOf(` ${author} ${type} `.toLowerCase());

  return text.startsWith(start) && end >= start.length
    ? sentence(capitalised(tidy(text.slice(start.length, end))))
    : '';
}

const itemUrl = ({ id, type }: { id: string; type: string }) =>
  `${SITE_URL}/marketplace/${getItemCategory(type)}/${encodeURIComponent(id)}`;

function itemLine(item: MarketplaceItemSummary) {
  const { keywords = [], in_collections: collections } = item;

  const facts = [
    descriptionIn(item),
    sentence(describePackContents(item)),
    item.author && `By ${item.author}.`,
    item.language && `Language: ${item.language}.`,
    item.requires_api_key && 'Needs an API key from the site it uses.',
    collections.length > 0 && `Collections: ${collections.map(formatCollectionName).join(', ')}.`,
    keywords.length > 0 && `Keywords: ${keywords.join(', ')}.`,
  ];

  return `- [${item.display_name}](${itemUrl(item)}): ${facts.filter(Boolean).join(' ')}`;
}

function kindSection(kind: MarketplaceKind, items: MarketplaceItemSummary[]) {
  const { type, intro } = MARKETPLACE_KINDS[kind];

  const lines = items
    .filter((item) => item.type === type)
    .sort((a, b) => a.display_name.localeCompare(b.display_name))
    .map(itemLine);

  const note = type === 'widgets' ? `${intro} ${WIDGETS_NEED_MUE_8}` : intro;
  return [note, lines.join('\n')];
}

const themeLine = ({ name, author, background, accent, text }: MarketplaceTheme) =>
  `- ${name}: background ${background}, accent ${accent}${text ? `, text ${text}` : ''}.${author ? ` By ${author}.` : ''}`;

const document = (parts: (string | false | undefined)[]) =>
  `${parts.filter(Boolean).join('\n\n')}\n`;

/** Everything in the marketplace, short enough to read in one go. */
export async function marketplaceMarkdown() {
  const [items, collections, themes] = await Promise.all([
    getMarketplaceItems(),
    getMarketplaceCollections().catch(() => []),
    getMarketplaceThemes().catch(() => []),
  ]);

  const kinds = Object.keys(MARKETPLACE_KINDS) as MarketplaceKind[];

  return document([
    '# Mue marketplace',
    '> Everything people can add to Mue, a free new tab page for Chrome, Edge, Firefox and Whale. All of it is free.',
    `${HOW_TO_ADD} The links go to the page of each item. Add \`.md\` to one to read what is in it, such as every quote in a pack.`,
    ...kinds.flatMap((kind) => [
      `## ${getMarketplaceTypeLabel(MARKETPLACE_KINDS[kind].type)}`,
      ...kindSection(kind, items),
    ]),
    themes.length > 0 && '## Themes',
    themes.length > 0 && THEMES_HELP,
    themes.length > 0 && themes.map(themeLine).join('\n'),
    collections.length > 0 && '## Collections',
    collections
      .map(({ name, display_name, description }) => {
        const url = `${SITE_URL}/marketplace/collection/${encodeURIComponent(name)}`;
        return `- [${display_name}](${url})${description ? `: ${tidy(description)}` : ''}`;
      })
      .join('\n'),
  ]);
}

export async function kindMarkdown(kind: MarketplaceKind) {
  const items = await getMarketplaceItems();
  const { title } = MARKETPLACE_KINDS[kind];

  const canAdd = kind !== 'widgets' || MUE_8_IS_OUT;

  return document([`# ${title}`, canAdd && HOW_TO_ADD, ...kindSection(kind, items)]);
}

export async function themesMarkdown() {
  const themes = await getMarketplaceThemes();
  return document(['# New tab themes', THEMES_HELP, themes.map(themeLine).join('\n')]);
}

const list = (items: string[]) => items.map((item) => `- ${item}`).join('\n');

/** One item, with what is inside it. Null when it is at another address. */
export async function itemMarkdown(category: string, id: string) {
  const [item, all] = await Promise.all([getMarketplaceItem(id), getMarketplaceItems()]);

  const type = normalizeTypeForFilter(item.type ?? '');
  if (getItemCategory(type) !== category) return null;

  const { photos = [], quotes = [], recipe, api_enabled } = item;
  const setup = item.setup ?? (item.items && { v: 1 as const, widgets: item.items });
  const names = Object.fromEntries(all.map(({ id: key, display_name }) => [key, display_name]));

  const facts: [string, string | undefined | false][] = [
    ['Kind', getMarketplaceTypeNoun(type)],
    [
      'Price',
      item.requires_api_key
        ? 'Free in Mue, but it needs an API key from the site it uses, which may charge'
        : 'Free',
    ],
    ['Made by', item.author],
    ['Language', item.language],
    [
      'Contents',
      describePackContents({ type, item_count: photos.length || quotes.length, api_enabled }),
    ],
    ['Keywords', item.keywords?.join(', ')],
    ['Updated', item.updated_at?.slice(0, 10)],
    ['Page', itemUrl({ id, type })],
    ['More like this', `${SITE_URL}${marketplaceKindPath(type)}`],
  ];

  const places = [...new Set(photos.flatMap(({ location }) => location?.trim() || []))];
  const photographers = [
    ...new Set(photos.flatMap(({ photographer }) => photographer?.trim() || [])),
  ];
  const sites = recipe ? sitesOf(recipe) : [];
  const widgets = partsOf(setup?.widgets).map(({ widget }) => widgetTitle(widget, names));
  const looks = setup ? looksOf(setup) : [];

  return document([
    `# ${item.display_name}`,
    item.description && `> ${sentence(tidy(item.description))}`,
    list(facts.flatMap(([name, value]) => (value ? `${name}: ${value}` : []))),
    type === 'widgets' && WIDGETS_NEED_MUE_8,
    (type !== 'widgets' || MUE_8_IS_OUT) && HOW_TO_ADD,
    places.length > 0 && `## Places\n\n${list(places)}`,
    photographers.length > 0 && `## Photographers\n\n${list(photographers)}`,
    quotes.length > 0 &&
      `## Quotes\n\n${list(
        quotes.map(({ quote, author }) => {
          return `${quote.replace(/\s+/g, ' ').trim()}${author ? ` (${author})` : ''}`;
        }),
      )}`,
    recipe &&
      `## Sites it contacts\n\n${sites.length > 0 ? list(sites) : 'None. It works without the internet.'}`,
    widgets.length > 0 && `## Widgets in it\n\n${list([...new Set(widgets)])}`,
    looks.length > 0 &&
      `## What it changes\n\n${list(looks.map(([name, value]) => `${name}: ${value}`))}`,
    `Everything in the marketplace: ${SITE_URL}/marketplace.md`,
  ]);
}

import { cache } from 'react';

import type { Recipe } from '@mue/widget-kit/recipe';
import type { Setup, SetupWidget } from '@mue/widget-kit/setup';

import { cachedJson, HOUR, MINUTE, UpstreamError } from '@/app/lib/edge-cache';

const MARKETPLACE_BASE_URL = 'https://api.muetab.com/v2/marketplace';
const MARKETPLACE_DATA_URL = 'https://marketplace-data.muetab.com';

const MARKETPLACE_TYPE_LABELS: Record<string, string> = {
  widgets: 'Widgets',
  themes: 'Themes',
  preset_settings: 'Setups',
  photo_packs: 'Photo Packs',
  quote_packs: 'Quote Packs',
  // detail page
  photos: 'Photo Packs',
  quotes: 'Quote Packs',
  settings: 'Setups',
  widget: 'Widgets',
};

type MarketplaceResponse<T> = {
  data: T;
};

export type MarketplaceCollection = {
  name: string;
  display_name: string;
  img?: string;
  description?: string;
  news?: boolean;
  news_link?: string;
};

export type MarketplaceItemSummary = {
  id: string;
  name: string;
  display_name: string;
  icon_url?: string;
  colour?: string;
  author?: string;
  language?: string;
  in_collections: string[];
  type: string;
  updated_at?: string;
  created_at?: string;
  views?: number;
  downloads?: number;
  item_count?: number;
  canonical_path?: string;
  api_enabled?: boolean;
  keywords?: string[];
  kind?: 'custom' | 'ready';
  /** Name, description, author, type and file name in lower case, for searching. */
  search_text?: string;
  requires_api_key?: boolean;
};

export type MarketplaceCollectionDetail = MarketplaceCollection & {
  items: MarketplaceItemSummary[];
};

export type MarketplaceItemDetail = {
  id: string;
  display_name: string;
  name: string;
  description?: string;
  icon_url?: string;
  screenshot_url?: string;
  keywords?: string[];
  type?: string;
  version?: string;
  author?: string;
  language?: string;
  views?: number;
  photos?: Array<{
    photographer?: string;
    location?: string;
    url: Record<string, string>;
  }>;
  quotes?: Array<{
    quote: string;
    author?: string;
  }>;
  colour?: string;
  updated_at?: string;
  created_at?: string;
  in_collections?: Array<MarketplaceCollection>;

  // setups
  setup?: Setup;

  // widgets: a recipe, or built-in widgets that are already set up
  icon?: string;
  recipe?: Recipe;
  items?: SetupWidget[];

  // API
  api_enabled?: boolean;
  api_provider?: string;
  api_endpoint?: string;
  direct_api?: boolean; // no proxy
  requires_api_key?: boolean;
  cache_refresh_interval?: number; // in seconds (default: 3600)

  // Settings
  settings_schema?: Array<{
    key: string;
    type: string;
    label: string;
    placeholder?: string;
    default?: unknown;
    required?: boolean;
    options?: Array<{ value: string; label: string }>;
    secure?: boolean;
    help_text?: string;
    dynamic?: boolean;
    options_source?: string;
    min?: number;
    max?: number;
    step?: number;
  }>;
  [key: string]: unknown;
};

const fetchMarketplace = <T>(path: string) => {
  return cachedJson<T>(`${MARKETPLACE_BASE_URL}/${path}`, 5 * MINUTE);
};

/** True when the marketplace answered that something doesn't exist, rather than not answering. */
export const isMissing = (error: unknown) => {
  return error instanceof UpstreamError && error.status === 404;
};

export function getMarketplaceTypeLabel(type: string): string {
  return MARKETPLACE_TYPE_LABELS[type] ?? type.replace(/_/g, ' ');
}

export function formatCollectionName(name: string): string {
  return name
    .replace(/_/g, ' ')
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function describePackContents(item: {
  type: string;
  item_count?: number;
  api_enabled?: boolean;
}): string {
  if (item.api_enabled || item.type === 'preset_settings') return '';
  const n = item.item_count ?? 0;

  if (item.type === 'photo_packs' || item.type === 'photos') {
    return `${n} ${n === 1 ? 'photo' : 'photos'}`;
  }

  if (item.type === 'quote_packs' || item.type === 'quotes') {
    return `${n} ${n === 1 ? 'quote' : 'quotes'}`;
  }

  return '';
}

export function getMarketplaceTypeNoun(type: string): string {
  if (type === 'photo_packs' || type === 'photos') return 'Photo pack';
  if (type === 'quote_packs' || type === 'quotes') return 'Quote pack';
  if (type === 'preset_settings' || type === 'settings') return 'Setup';
  if (type === 'widgets' || type === 'widget') return 'Widget';

  return getMarketplaceTypeLabel(type);
}

/** One or two sentences for search results: the maker's own words, then what is in it. */
export function describeItem(item: MarketplaceItemDetail, type: string): string {
  const own = (item.description ?? '')
    .replace(/\\n/g, '\n')
    .replace(/^.*https?:\/\/.*$/gm, '')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[^.!?…]$/, '$&.');

  const contents = item.photos
    ? describePackContents({ type, item_count: item.photos.length, api_enabled: item.api_enabled })
    : item.quotes
      ? describePackContents({ type, item_count: item.quotes.length })
      : '';

  const noun = getMarketplaceTypeNoun(type).toLowerCase();
  const by = item.author ? ` by ${item.author}` : '';
  const start = item.requires_api_key ? `A ${noun}` : `Free ${noun}`;
  const kind = `${start}${by} for the Mue new tab page${contents ? `: ${contents.toLowerCase()}` : ''}.`;

  return [own, kind].filter(Boolean).join(' ');
}

export type ItemCategory = 'packs' | 'presets' | 'widgets';

export function getItemCategory(type: string): ItemCategory {
  if (type === 'widgets') return 'widgets';
  if (type === 'preset_settings') return 'presets';

  return 'packs';
}

export function getInitials(name: string): string {
  const words = name.trim().split(/\s+/);
  if (words.length === 1) return words[0][0].toUpperCase();

  return (words[0][0] + words[1][0]).toUpperCase();
}

export function normalizeTypeForFilter(type: string): string {
  const mapping: Record<string, string> = {
    photos: 'photo_packs',
    quotes: 'quote_packs',
    settings: 'preset_settings',
    widget: 'widgets',
  };

  return mapping[type] || type;
}

export function slugifyAuthor(author: string): string {
  return author
    .toLowerCase()
    .normalize('NFD') // decompose accented characters
    .replace(/[\u0300-\u036f]/g, '') // remove diacritics
    .replace(/[^\w\s-]/g, '') // remove non-word chars (except spaces and hyphens)
    .replace(/\s+/g, '-') // replace spaces with hyphens
    .replace(/-+/g, '-') // replace multiple hyphens with single hyphen
    .trim();
}

export function deslugifyAuthor(slug: string): string {
  return slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export async function getMarketplaceCollections(): Promise<MarketplaceCollection[]> {
  const payload = await fetchMarketplace<MarketplaceResponse<MarketplaceCollection[]>>(
    'collections?features=widgets',
  );
  return payload.data;
}

export const getMarketplaceItems = cache(async function getMarketplaceItems(
  includeAnalytics: boolean = false,
): Promise<MarketplaceItemSummary[]> {
  const params = includeAnalytics ? '&include_analytics=true' : '';
  const payload = await fetchMarketplace<MarketplaceResponse<MarketplaceItemSummary[]>>(
    `items/all?features=widgets${params}`,
  );
  return payload.data;
});

type StoredItem = MarketplaceItemDetail & { canonical_path?: string };

/** The same item from the files the API reads, for when the API can't answer. */
async function getStoredItem(id: string): Promise<StoredItem> {
  const [items, collections] = await Promise.all([
    getMarketplaceItems(),
    getMarketplaceCollections().catch(() => []),
  ]);

  const summary = items.find((item) => item.id === id);
  if (!summary?.canonical_path) throw new UpstreamError(id, 404);

  const path = summary.canonical_path;
  const file = await cachedJson<StoredItem>(`${MARKETPLACE_DATA_URL}/${path}.json`, HOUR);

  return {
    ...file,
    id,
    display_name: summary.display_name,
    name: summary.name,
    canonical_path: path,
    in_collections: collections.filter(({ name }) => summary.in_collections.includes(name)),
  };
}

export const getMarketplaceItem = cache(async (id: string): Promise<MarketplaceItemDetail> => {
  const item = await fetchMarketplace<MarketplaceResponse<StoredItem>>(
    `item/${encodeURIComponent(id)}`,
  ).then(
    ({ data }) => data,
    (error) => {
      if (isMissing(error)) throw error;
      return getStoredItem(id);
    },
  );

  return { ...item, type: item.type ?? item.canonical_path?.split('/')[0] };
});

export type MarketplaceTheme = {
  name: string;
  author?: string;
  background: string;
  accent: string;
  text?: string;
};

const HEX = /^#[\da-f]{6}$/i;

/** Page colours for Mue. They are one list rather than items, because Mue copies the colours. */
export async function getMarketplaceThemes(): Promise<MarketplaceTheme[]> {
  const themes = await cachedJson<MarketplaceTheme[]>(`${MARKETPLACE_DATA_URL}/themes.json`, HOUR);

  return themes.filter(({ background, accent, text }) =>
    [background, accent, text ?? background].every((colour) => HEX.test(colour)),
  );
}

export type WidgetSample = { now: string; data: Record<string, unknown> };

/** Saved answers for a widget's preview, so visitors don't contact the sites it reads. */
export async function getWidgetSample(name: string): Promise<WidgetSample | null> {
  try {
    return await cachedJson<WidgetSample>(
      `${MARKETPLACE_DATA_URL}/widget_samples/${encodeURIComponent(name)}.json`,
      HOUR,
    );
  } catch {
    return null;
  }
}

export async function getMarketplaceCollection(name: string): Promise<MarketplaceCollectionDetail> {
  try {
    const payload = await fetchMarketplace<MarketplaceResponse<MarketplaceCollectionDetail>>(
      `collection/${encodeURIComponent(name)}?features=widgets`,
    );

    return payload.data;
  } catch (error) {
    if (isMissing(error)) throw error;

    const [items, collections] = await Promise.all([
      getMarketplaceItems(),
      getMarketplaceCollections(),
    ]);

    const collection = collections.find((known) => known.name === name);
    if (!collection) throw new UpstreamError(name, 404);

    return { ...collection, items: items.filter((item) => item.in_collections.includes(name)) };
  }
}

/** The marketplace's pages for one kind of item. */
export const MARKETPLACE_KINDS = {
  'photo-packs': {
    type: 'photo_packs',
    title: 'New tab wallpapers and photo packs',
    description:
      'Free photo packs for your new tab page: landscapes, cities, animals, cars and more. Add one to Mue and every new tab shows a different photo.',
    intro:
      'Each pack is a set of photos for the background of your new tab. Add as many as you like, and Mue shows a different one as you browse.',
  },
  'quote-packs': {
    type: 'quote_packs',
    title: 'New tab quote packs',
    description:
      'Free quote packs for your new tab page, from motivational and philosophical to films and games, in several languages. Read every quote before you add it.',
    intro:
      'Pick what Mue quotes to you on a new tab. Every pack lists all of its quotes, so you can read them before you add it.',
  },
  setups: {
    type: 'preset_settings',
    title: 'New tab setups',
    description:
      'Ready-made looks for the Mue new tab page: background, fonts and layout set up for you. See what is in each one before you use it.',
    intro: 'A setup changes the look and layout of your new tab in one go.',
  },
  widgets: {
    type: 'widgets',
    title: 'New tab widgets',
    description:
      'Free widgets made for the Mue new tab page, such as exchange rates, tube status, sunrise times and tech news. Made without code, and each one lists the sites it contacts.',
    intro: 'Extra widgets to add to your new tab. Each one lists the sites it contacts.',
  },
} as const;

export type MarketplaceKind = keyof typeof MARKETPLACE_KINDS;

export const isMarketplaceKind = (value: string): value is MarketplaceKind =>
  Object.hasOwn(MARKETPLACE_KINDS, value);

/** The page that lists every item of a type. */
export function marketplaceKindPath(type: string) {
  const wanted = normalizeTypeForFilter(type);
  const kind = Object.entries(MARKETPLACE_KINDS).find(([, { type }]) => type === wanted)?.[0];
  return kind ? `/marketplace/${kind}` : '/marketplace';
}

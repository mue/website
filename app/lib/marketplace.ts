import type { Recipe } from '@mue/widget-kit/recipe';
import type { Setup, SetupWidget } from '@mue/widget-kit/setup';

import { edgeCachedFetch, HOUR, MINUTE } from '@/app/lib/edge-cache';

const MARKETPLACE_BASE_URL = 'https://api.muetab.com/v2/marketplace';
const MARKETPLACE_DATA_URL = 'https://marketplace-data.muetab.com';

const MARKETPLACE_TYPE_LABELS: Record<string, string> = {
  widgets: 'Widgets',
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
  api_enabled?: boolean;
  keywords?: string[];
  kind?: 'custom' | 'ready';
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

async function fetchMarketplace<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await edgeCachedFetch(`${MARKETPLACE_BASE_URL}/${path}`, 5 * MINUTE, init);

  if (!response.ok) {
    throw new Error(`Marketplace request failed: ${response.status} ${response.statusText}`);
  }

  return response.json() as Promise<T>;
}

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
  kind?: string;
}): string {
  if (item.api_enabled) return 'Live feed';
  if (item.type === 'preset_settings') return '';
  const n = item.item_count ?? 0;

  if (item.type === 'photo_packs' || item.type === 'photos') {
    return `${n} ${n === 1 ? 'photo' : 'photos'}`;
  }

  if (item.type === 'quote_packs' || item.type === 'quotes') {
    return `${n} ${n === 1 ? 'quote' : 'quotes'}`;
  }

  return item.kind === 'ready' ? 'Ready-made' : '';
}

export function getMarketplaceTypeNoun(type: string): string {
  if (type === 'photo_packs' || type === 'photos') return 'Photo pack';
  if (type === 'quote_packs' || type === 'quotes') return 'Quote pack';
  if (type === 'preset_settings' || type === 'settings') return 'Setup';
  if (type === 'widgets' || type === 'widget') return 'Widget';

  return getMarketplaceTypeLabel(type);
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

export async function getMarketplaceItems(
  includeAnalytics: boolean = false,
): Promise<MarketplaceItemSummary[]> {
  const params = includeAnalytics ? '&include_analytics=true' : '';
  const payload = await fetchMarketplace<MarketplaceResponse<MarketplaceItemSummary[]>>(
    `items/all?features=widgets${params}`,
  );
  return payload.data;
}

export async function getMarketplaceItem(
  _category: ItemCategory,
  id: string,
): Promise<MarketplaceItemDetail> {
  const payload = await fetchMarketplace<
    MarketplaceResponse<MarketplaceItemDetail & { canonical_path?: string }>
  >(`item/${id}`);

  const item = payload.data;
  item.type ??= item.canonical_path?.split('/')[0];
  return item;
}

export type WidgetSample = { now: string; data: Record<string, unknown> };

/** Saved answers for a widget's preview, so visitors don't contact the sites it reads. */
export async function getWidgetSample(name: string): Promise<WidgetSample | null> {
  try {
    const response = await edgeCachedFetch(
      `${MARKETPLACE_DATA_URL}/widget_samples/${encodeURIComponent(name)}.json`,
      HOUR,
    );

    return response.ok ? ((await response.json()) as WidgetSample) : null;
  } catch {
    return null;
  }
}

export async function getMarketplaceCollection(name: string): Promise<MarketplaceCollectionDetail> {
  const payload = await fetchMarketplace<MarketplaceResponse<MarketplaceCollectionDetail>>(
    `collection/${name}?features=widgets`,
  );

  return payload.data;
}

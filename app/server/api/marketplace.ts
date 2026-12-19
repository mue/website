import 'server-only';
import { cacheLife } from 'next/cache';

import { edgeCachedFetch, MINUTE } from '@/app/lib/edge-cache';
import type {
  MarketplaceCollection,
  MarketplaceCollectionDetail,
  MarketplaceItemDetail,
  MarketplaceItemSummary,
} from '@/app/lib/marketplace';

const MARKETPLACE_BASE_URL = 'https://api.muetab.com/v2/marketplace';

type MarketplaceResponse<T> = {
  data: T;
};

// Every marketplace page reads the API and item pages load the whole catalogue, so keep API
// responses cached at both Next.js ('use cache') and Cloudflare's edge.
async function fetchMarketplace<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await edgeCachedFetch(`${MARKETPLACE_BASE_URL}/${path}`, 5 * MINUTE, init);

  if (!response.ok) {
    throw new Error(`Marketplace request failed: ${response.status} ${response.statusText}`);
  }

  return response.json() as Promise<T>;
}

export async function getMarketplaceCollections(): Promise<MarketplaceCollection[]> {
  'use cache';
  cacheLife('minutes');
  const payload =
    await fetchMarketplace<MarketplaceResponse<MarketplaceCollection[]>>('collections');
  return payload.data;
}

export async function getMarketplaceItems(
  includeAnalytics: boolean = false,
): Promise<MarketplaceItemSummary[]> {
  'use cache';
  cacheLife('minutes');
  const params = includeAnalytics ? '?include_analytics=true' : '';
  const payload = await fetchMarketplace<MarketplaceResponse<MarketplaceItemSummary[]>>(
    `items/all${params}`,
  );
  return payload.data;
}

export async function getMarketplaceItem(
  _category: 'packs' | 'presets',
  id: string,
): Promise<MarketplaceItemDetail> {
  'use cache';
  cacheLife('minutes');
  const payload = await fetchMarketplace<
    MarketplaceResponse<MarketplaceItemDetail & { canonical_path?: string }>
  >(`item/${id}`);
  const item = payload.data;
  // the API leaves `type` out on some items; canonical_path ("quote_packs/name") still carries it
  item.type ??= item.canonical_path?.split('/')[0];
  return item;
}

export async function getMarketplaceCollection(name: string): Promise<MarketplaceCollectionDetail> {
  'use cache';
  cacheLife('minutes');
  const payload = await fetchMarketplace<MarketplaceResponse<MarketplaceCollectionDetail>>(
    `collection/${name}`,
  );

  return payload.data;
}

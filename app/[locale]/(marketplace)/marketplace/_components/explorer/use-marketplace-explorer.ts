import { nameOf } from '@/app/lib/words/words';
import { useMemo, useState, useEffect } from 'react';

import { useSearchParams } from 'next/navigation';
import { useI18n, usePlainPathname } from '@/app/lib/i18n/client';
import { useWordSource } from '@/app/lib/words/use-word-source';
import { getMarketplaceTypeLabel } from '@/app/lib/marketplace';
import type { MarketplaceCollection, MarketplaceItemSummary } from '@/app/lib/marketplace';

import { useSavedContext } from '@/app/lib/saved-context';
import { EMBED_PARAMS } from '@/app/lib/embed';
import { useEmbed } from '@/app/lib/embed-context';

import { search as searchItems } from './search';

export const PAGE_SIZE = 24;

const SORT_MIGRATION: Record<string, string> = {
  newest: 'trending',
  updated: 'trending',
  'name-asc': 'recommended',
  'name-desc': 'recommended',
  'least-viewed': 'hidden-gems',
};

export const SORT_OPTIONS = [
  { value: 'recommended', label: 'discover.sort.options.recommended' },
  { value: 'trending', label: 'discover.sort.options.trending' },
  { value: 'most-downloaded', label: 'discover.sort.options.most_downloaded' },
  { value: 'most-viewed', label: 'discover.sort.options.most_viewed' },
  { value: 'hidden-gems', label: 'discover.sort.options.hidden_gems' },
] as const;

function migrateSort(sort: string | null): string | null {
  if (!sort) return null;
  return SORT_MIGRATION[sort] ?? sort;
}

function stableHash(str: string, seed: number): number {
  let h = seed;

  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) - h + str.charCodeAt(i)) | 0;
  }

  return h;
}

export function useMarketplaceExplorer(
  items: MarketplaceItemSummary[],
  collections: MarketplaceCollection[],
) {
  const searchParams = useSearchParams();
  const search = useMemo(
    () => Object.fromEntries(searchParams.entries()) as Record<string, string | undefined>,
    [searchParams],
  );
  const pathname = usePlainPathname();

  const { saved, isSaved, loaded: savedLoaded } = useSavedContext();
  const { isEmbed, sendMessage, config } = useEmbed();
  const words = useWordSource();
  const { href } = useI18n();

  const randomSeed = useMemo(() => {
    const currentHour = Math.floor(Date.now() / (1000 * 60 * 60));
    const baseSeed = currentHour % 10000;

    if (typeof window === 'undefined') return baseSeed;

    try {
      const stored = sessionStorage.getItem('mkt_random_seed');
      const storedHour = sessionStorage.getItem('mkt_random_seed_hour');

      if (stored && storedHour && parseInt(storedHour, 10) === currentHour) {
        return parseInt(stored, 10);
      }

      sessionStorage.setItem('mkt_random_seed', String(baseSeed));
      sessionStorage.setItem('mkt_random_seed_hour', String(currentHour));
    } catch {
      /* ignore */
    }

    return baseSeed;
  }, []);

  const [query, setQuery] = useState(search.q ?? search.search ?? '');
  const [typeFilter, setTypeFilter] = useState<string>(() => {
    if (search.type) return search.type;

    if (typeof window !== 'undefined') {
      const stored = window.localStorage.getItem('mkt_type');
      if (stored) return stored;
    }

    return 'all';
  });

  const [collectionFilter, setCollectionFilter] = useState<string | null>(
    search.collection ?? null,
  );

  const [sortBy, setSortBy] = useState<string>(() => {
    const fromUrl = migrateSort(search.sort ?? null);
    if (fromUrl) return fromUrl;

    if (typeof window !== 'undefined') {
      const stored = migrateSort(window.localStorage.getItem('mkt_sort'));

      if (stored) {
        window.localStorage.setItem('mkt_sort', stored);
        return stored;
      }
    }
    return 'recommended';
  });

  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [paging, setPaging] = useState(() => ({
    key: null as string | null,
    page: Math.max(1, parseInt(search.page ?? '1', 10) || 1),
  }));
  const [debouncedQuery, setDebouncedQuery] = useState(query);

  useEffect(() => {
    setTypeFilter(search.type ?? 'all');
    setCollectionFilter(search.collection ?? null);
    setQuery(search.q ?? search.search ?? '');

    const urlSort = migrateSort(search.sort ?? null);
    if (urlSort) setSortBy(urlSort);
  }, [search]);

  useEffect(() => {
    if (config.filters?.type) setTypeFilter(config.filters.type);
    if (config.filters?.collection) setCollectionFilter(config.filters.collection);
  }, [config]);

  const collectionNameMap = useMemo(
    () => new Map(collections.map((c) => [c.name, c.display_name])),
    [collections],
  );

  const collectionFilterLabel = useMemo(() => {
    if (!collectionFilter) return null;

    return collectionNameMap.get(collectionFilter) ?? collectionFilter.replace(/_/g, ' ');
  }, [collectionFilter, collectionNameMap]);

  const typeCounts = useMemo(() => {
    const counts = new Map<string, number>();
    items.forEach((item) => counts.set(item.type, (counts.get(item.type) ?? 0) + 1));

    return Array.from(counts.entries())
      .map(([type, count]) => ({ type, count }))
      .sort((a, b) =>
        getMarketplaceTypeLabel(a.type).localeCompare(getMarketplaceTypeLabel(b.type)),
      );
  }, [items]);

  const found = useMemo(
    () => searchItems(items, query, (item) => nameOf(words, item)),
    [items, query, words],
  );

  const matchingItems = useMemo(() => {
    return (found?.items ?? items).filter((item) => {
      const matchesType = typeFilter === 'all' || item.type === typeFilter;
      const matchesCollection = !collectionFilter || item.in_collections.includes(collectionFilter);

      return matchesType && matchesCollection;
    });
  }, [collectionFilter, found, items, typeFilter]);

  // What the search finds with the tabs and collection out of the way
  const everywhereCount = found?.items.length ?? 0;

  const savedItems = useMemo(
    () => matchingItems.filter((item) => isSaved(item.type, item.name)),
    [matchingItems, isSaved],
  );

  const filteredItems = useMemo(() => {
    return (showSavedOnly ? savedItems : matchingItems).toSorted((a, b) => {
      switch (sortBy) {
        case 'trending': {
          const aScore = (a.views || 0) * 0.3 + (a.downloads || 0) * 0.7;
          const bScore = (b.views || 0) * 0.3 + (b.downloads || 0) * 0.7;
          return aScore !== bScore ? bScore - aScore : a.display_name.localeCompare(b.display_name);
        }

        case 'most-downloaded': {
          const diff = (b.downloads || 0) - (a.downloads || 0);
          return diff !== 0 ? diff : a.display_name.localeCompare(b.display_name);
        }

        case 'most-viewed': {
          const diff = (b.views || 0) - (a.views || 0);
          return diff !== 0 ? diff : a.display_name.localeCompare(b.display_name);
        }

        case 'hidden-gems': {
          const diff = (a.views || 0) - (b.views || 0);
          return diff !== 0 ? diff : a.display_name.localeCompare(b.display_name);
        }

        case 'recommended':
        default:
          // A search is already in order of how well each item matches
          if (found) return 0;

          return stableHash(a.name, randomSeed) - stableHash(b.name, randomSeed);
      }
    });
  }, [found, matchingItems, savedItems, sortBy, randomSeed, showSavedOnly]);

  useEffect(() => {
    if (isEmbed && query) {
      sendMessage('marketplace:search', { query, resultsCount: filteredItems.length });
    }
  }, [query, filteredItems.length, isEmbed, sendMessage]);

  const viewKey = [query, typeFilter, collectionFilter, sortBy, showSavedOnly].join('|');
  const [firstKey] = useState(viewKey);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE));
  const rawPage =
    paging.key === viewKey || (paging.key === null && viewKey === firstKey) ? paging.page : 1;
  const page = Math.min(rawPage, totalPages);

  const visibleItems = useMemo(
    () => filteredItems.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [filteredItems, page],
  );

  const resetFilters = () => {
    setQuery('');
    if (!isEmbed) setTypeFilter('all');
    setCollectionFilter(null);
    setSortBy('recommended');
    setShowSavedOnly(false);
  };

  useEffect(() => {
    try {
      if (typeFilter === 'all') window.localStorage.removeItem('mkt_type');
      else window.localStorage.setItem('mkt_type', typeFilter);
    } catch {}
  }, [typeFilter]);

  useEffect(() => {
    try {
      if (sortBy === 'recommended') window.localStorage.removeItem('mkt_sort');
      else window.localStorage.setItem('mkt_sort', sortBy);
    } catch {}
  }, [sortBy]);

  useEffect(() => {
    const handle = setTimeout(() => setDebouncedQuery(query), 300);
    return () => clearTimeout(handle);
  }, [query]);

  useEffect(() => {
    const params = new URLSearchParams();

    if (debouncedQuery) params.set('q', debouncedQuery);
    if (typeFilter && typeFilter !== 'all') params.set('type', typeFilter);
    if (collectionFilter) params.set('collection', collectionFilter);
    if (sortBy && sortBy !== 'recommended') params.set('sort', sortBy);
    if (page > 1) params.set('page', String(page));

    const current = new URLSearchParams(window.location.search);

    for (const name of EMBED_PARAMS) {
      const value = current.get(name);
      if (value) params.set(name, value);
    }

    const qs = params.toString();
    const url = href(qs ? `${pathname}?${qs}` : pathname);

    window.history.replaceState(null, '', url);
  }, [debouncedQuery, typeFilter, collectionFilter, sortBy, page, pathname, href]);

  const isSearching = query.trim().length > 0;
  const hasActiveFilters = !!(
    query ||
    (!isEmbed && typeFilter !== 'all') ||
    collectionFilter ||
    showSavedOnly
  );

  const popularItems = useMemo(
    () =>
      items
        .filter((item) => !isEmbed || typeFilter === 'all' || item.type === typeFilter)
        .toSorted((a, b) => (b.downloads || 0) - (a.downloads || 0))
        .slice(0, 4),
    [items, isEmbed, typeFilter],
  );

  const searchEverywhere = () => {
    setTypeFilter('all');
    setCollectionFilter(null);
    setShowSavedOnly(false);
  };

  return {
    corrected: found?.corrected ?? null,
    // The extension chooses the type of an embedded page, so there is nowhere wider to look
    everywhereCount: isEmbed ? 0 : everywhereCount,
    searchEverywhere,
    popularItems,
    query,
    setQuery,
    typeFilter,
    setTypeFilter,
    collectionFilter,
    setCollectionFilter,
    collectionFilterLabel,
    sortBy,
    setSortBy,
    showSavedOnly,
    setShowSavedOnly,
    filteredItems,
    matchingCount: matchingItems.length,
    matchingSavedCount: savedItems.length,
    visibleItems,
    page,
    totalPages,
    setPage: (p: number) => setPaging({ key: viewKey, page: p }),
    typeCounts,
    isSearching,
    hasActiveFilters,
    savedCount: saved.filter(({ type }) => type !== 'themes').length,
    savedLoaded,
    isEmbed,
    resetFilters,
  };
}

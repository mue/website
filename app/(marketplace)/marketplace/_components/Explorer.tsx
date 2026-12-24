'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { Segmented } from '@mue/ui/segmented';
import { ArrowRight, FunnelX, Heart, Plus, Search, X } from 'lucide-react';

import type { MarketplaceCollection, MarketplaceItemSummary } from '@/app/lib/marketplace';
import { getMarketplaceTypeLabel, MARKETPLACE_KINDS } from '@/app/lib/marketplace';
import { FavoritesProvider } from '@/app/lib/favorites-context';
import { useEmbed } from '@/app/lib/embed-context';
import { cn } from '@/app/lib/utils';
import { Button } from '@/app/components/ui/Button';
import { Select, SelectContent, SelectItem, SelectTrigger } from '@/app/components/ui/Select';

import { PackGrid } from './PackGrid';
import { CollectionImage } from './CollectionImage';
import { Pagination } from './explorer/Pagination';
import {
  useMarketplaceExplorer,
  PAGE_SIZE,
  SORT_OPTIONS,
} from './explorer/use-marketplace-explorer';

// The same as a section title in Mue's settings, where these pages are shown
const sectionTitle = 'text-[17px] leading-[1.35] font-semibold tracking-[-0.01em] text-foreground';

type CollectionWithTypes = MarketplaceCollection & {
  contentTypes: string[];
};

type MarketplaceExplorerProps = {
  items: MarketplaceItemSummary[];
  collections: MarketplaceCollection[];
  randomCollections: CollectionWithTypes[];
};

export function MarketplaceExplorer(props: MarketplaceExplorerProps) {
  return (
    <FavoritesProvider>
      <MarketplaceExplorerContent {...props} />
    </FavoritesProvider>
  );
}

function MarketplaceExplorerContent({
  items,
  collections,
  randomCollections,
}: MarketplaceExplorerProps) {
  const x = useMarketplaceExplorer(items, collections);
  const { buildEmbedUrl } = useEmbed();

  const authorCount = new Set(items.map((i) => i.author).filter(Boolean)).size;
  const gridTop = useRef<HTMLDivElement>(null);

  const goToPage = (p: number) => {
    x.setPage(p);

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    gridTop.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  };

  // they are photo packs, so they'd push everything else down
  const showCollections =
    randomCollections.length > 0 && ['all', 'photo_packs'].includes(x.typeFilter);

  return (
    <>
      {!x.isEmbed && (
        <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-[2.5rem] text-foreground sm:text-5xl">Marketplace</h1>
            <p className="mt-2 text-sm text-muted-foreground tabular">
              {items.length} items · {authorCount} authors
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {randomCollections.length === 0 && (
              <Button asChild variant="outline">
                <Link href={'/marketplace/collections' as any}>Collections</Link>
              </Button>
            )}
            <Button asChild variant="outline">
              <Link href={'/marketplace/authors' as any}>Authors</Link>
            </Button>
            <Button asChild>
              <Link href={'/marketplace/create' as any}>
                <Plus className="h-4 w-4" />
                Create an addon
              </Link>
            </Button>
          </div>
        </header>
      )}

      {showCollections && (
        <section aria-labelledby="featured-collections">
          <div className="mb-3 flex items-baseline justify-between gap-4">
            <h2 id="featured-collections" className={sectionTitle}>
              Featured collections
            </h2>
            <Link
              href={buildEmbedUrl('/marketplace/collections') as any}
              className="group shrink-0 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              See all
              <span className="sr-only"> collections</span>
              <ArrowRight
                aria-hidden
                className="ml-1.5 inline h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none"
              />
            </Link>
          </div>

          <ul className="grid gap-2 sm:grid-cols-3 sm:gap-3" role="list">
            {randomCollections.map((c) => (
              <li key={c.name}>
                <CollectionTile collection={c} items={items} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="flex flex-col gap-6">
        <Toolbar x={x} />

        <div ref={gridTop} className="scroll-mt-6">
          {!x.isEmbed && (x.hasActiveFilters || x.isSearching) && (
            <ItemCount x={x} className="mb-3" />
          )}

          <PackGrid
            items={x.visibleItems}
            empty={
              <div className="flex flex-col items-center rounded-xl border border-dashed border-border px-6 py-16 text-center">
                <Search className="h-6 w-6 text-muted-foreground" aria-hidden />
                <h3 className="mt-4 text-lg font-semibold text-foreground">Nothing found</h3>
                <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                  {x.showFavoritesOnly && !x.isSearching
                    ? 'Press the heart on anything to keep it here.'
                    : x.isSearching
                      ? `Nothing matches “${x.query.trim()}”. Try another name or an author.`
                      : 'Nothing matches these filters.'}
                </p>

                {x.hasActiveFilters && (
                  <Button variant="outline" onClick={x.resetFilters} className="mt-6">
                    <FunnelX className="h-4 w-4" />
                    Clear filters
                  </Button>
                )}
              </div>
            }
          />

          {x.totalPages > 1 && (
            <div className="mt-10 flex flex-col items-center gap-3">
              <Pagination page={x.page} totalPages={x.totalPages} onChange={goToPage} />
              <span className="plate-caption tabular">
                {(x.page - 1) * PAGE_SIZE + 1}–{(x.page - 1) * PAGE_SIZE + x.visibleItems.length} of{' '}
                {x.filteredItems.length}
              </span>
            </div>
          )}
        </div>
      </section>

      {!x.isEmbed && (
        <nav aria-labelledby="browse-by-kind" className="border-t border-border pt-8">
          <h2 id="browse-by-kind" className={sectionTitle}>
            See everything of one kind
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {Object.entries(MARKETPLACE_KINDS).map(([kind, { type }]) => (
              <li key={kind}>
                <Button asChild variant="outline">
                  <Link href={`/marketplace/${kind}` as any}>{getMarketplaceTypeLabel(type)}</Link>
                </Button>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
}

type Explorer = ReturnType<typeof useMarketplaceExplorer>;

function Toolbar({ x }: { x: Explorer }) {
  const total = x.typeCounts.reduce((n, t) => n + t.count, 0);
  const tabs = [
    { type: 'all', label: 'All', count: total },
    ...x.typeCounts.map((t) => ({
      type: t.type,
      label: getMarketplaceTypeLabel(t.type),
      count: t.count,
    })),
  ];
  const sortLabel = SORT_OPTIONS.find((o) => o.value === x.sortBy)?.label ?? 'Recommended';

  return (
    <div className={cn(!x.isEmbed && 'border-b border-border')}>
      <div className="relative">
        <Search
          className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden
        />
        <input
          type="search"
          value={x.query}
          onChange={(e) => x.setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Escape' && x.setQuery('')}
          placeholder="Search by name, author or keyword"
          aria-label="Search the marketplace"
          className="h-(--size-control-lg) w-full rounded-(--radius-control) bg-muted pr-12 pl-11 text-base text-foreground outline-none ring-1 ring-transparent transition-[box-shadow,background-color] placeholder:text-muted-foreground hover:ring-border focus:bg-background focus:ring-2 focus:ring-ring [&::-webkit-search-cancel-button]:hidden"
        />

        {x.query && (
          <button
            type="button"
            onClick={() => x.setQuery('')}
            className="absolute top-1/2 right-3 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-2 sm:gap-x-4">
        {x.isEmbed ? (
          <>
            <Segmented
              label="Show"
              value={x.showFavoritesOnly ? 'favourites' : 'all'}
              onChange={(value) => x.setShowFavoritesOnly(value === 'favourites')}
              options={[
                { value: 'all', label: <CountedLabel label="All" count={x.matchingCount} /> },
                {
                  value: 'favourites',
                  label: (
                    <CountedLabel
                      label="Favourites"
                      count={x.favoritesLoaded ? x.matchingFavoritesCount : 0}
                    />
                  ),
                  icon: (
                    <Heart
                      className={cn(
                        'max-sm:hidden',
                        x.showFavoritesOnly && 'fill-current text-brand',
                      )}
                    />
                  ),
                },
              ]}
            />
            <ItemCount x={x} className="sr-only" />
            <CollectionChip x={x} />
          </>
        ) : (
          <div
            role="group"
            aria-label="Filter by type"
            className="flex min-w-0 basis-full flex-wrap items-center gap-1 sm:-mb-px sm:basis-0 sm:flex-1 sm:flex-nowrap sm:overflow-x-auto sm:[scrollbar-width:none]"
          >
            {tabs.map((t) => (
              <TabButton
                key={t.type}
                active={!x.showFavoritesOnly && x.typeFilter === t.type}
                onClick={() => {
                  x.setShowFavoritesOnly(false);
                  x.setTypeFilter(t.type);
                }}
              >
                {t.label}
                <CountBadge active={!x.showFavoritesOnly && x.typeFilter === t.type}>
                  {t.count}
                </CountBadge>
              </TabButton>
            ))}

            <TabButton
              active={x.showFavoritesOnly}
              onClick={() => {
                if (!x.showFavoritesOnly) x.setTypeFilter('all');
                x.setShowFavoritesOnly(!x.showFavoritesOnly);
              }}
            >
              <Heart
                className={cn('h-3.5 w-3.5', x.showFavoritesOnly && 'fill-current text-brand')}
              />
              Favourites
              {x.favoritesLoaded && x.favoritesCount > 0 && (
                <CountBadge active={x.showFavoritesOnly}>{x.favoritesCount}</CountBadge>
              )}
            </TabButton>

            <CollectionChip x={x} />
          </div>
        )}

        <Select value={x.sortBy} onValueChange={x.setSortBy}>
          <SelectTrigger
            aria-label={`Sort: ${sortLabel}`}
            className={cn(
              'ml-auto shrink-0 gap-1.5 bg-transparent px-2 font-medium hover:bg-muted hover:ring-transparent',
              !x.isEmbed && 'max-sm:order-first',
            )}
          >
            <span className="hidden text-muted-foreground sm:inline">Sort</span>
            <span>{sortLabel}</span>
          </SelectTrigger>
          <SelectContent align="end">
            {SORT_OPTIONS.map((o) => (
              <SelectItem key={o.value} value={o.value}>
                {o.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

function CountedLabel({ label, count }: { label: string; count: number }) {
  return (
    <>
      {label}
      {count > 0 && <span className="text-xs text-muted-foreground tabular">{count}</span>}
    </>
  );
}

function ItemCount({ x, className }: { x: Explorer; className?: string }) {
  return (
    <p className={cn('text-sm text-muted-foreground tabular', className)} aria-live="polite">
      <strong className="font-semibold text-foreground">{x.filteredItems.length}</strong>{' '}
      {x.filteredItems.length === 1 ? 'item' : 'items'}
      {x.isSearching && <> matching “{x.query.trim()}”</>}
      {!x.isEmbed && x.collectionFilterLabel && <> in {x.collectionFilterLabel}</>}
    </p>
  );
}

function CollectionChip({ x }: { x: Explorer }) {
  if (!x.collectionFilterLabel) return null;

  return (
    <span className="flex shrink-0 items-center gap-1 rounded-full bg-muted py-1 pr-1 pl-3 text-sm text-foreground">
      {x.collectionFilterLabel}
      <button
        type="button"
        onClick={() => x.setCollectionFilter(null)}
        className="grid h-6 w-6 place-items-center rounded-full text-muted-foreground hover:bg-background hover:text-foreground"
        aria-label={`Stop filtering by ${x.collectionFilterLabel}`}
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </span>
  );
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'relative flex h-11 shrink-0 items-center gap-1.5 px-3 text-sm font-medium transition-colors',
        'after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:rounded-full after:bg-brand after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.16,1,0.3,1)]',
        active
          ? 'text-foreground after:scale-x-100'
          : 'text-muted-foreground after:scale-x-0 hover:text-foreground',
      )}
    >
      {children}
    </button>
  );
}

function CountBadge({ active, children }: { active: boolean; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        'grid h-5 min-w-5 place-items-center rounded-full px-1.5 text-xs font-semibold tabular transition-colors',
        active ? 'bg-brand/85 text-ink' : 'bg-muted text-muted-foreground',
      )}
    >
      {children}
    </span>
  );
}

function CollectionTile({
  collection,
  items,
}: {
  collection: CollectionWithTypes;
  items: MarketplaceItemSummary[];
}) {
  const { buildEmbedUrl } = useEmbed();
  const count = items.filter((i) => i.in_collections.includes(collection.name)).length;

  return (
    <Link
      href={buildEmbedUrl(`/marketplace/collection/${encodeURIComponent(collection.name)}`) as any}
      className="group relative flex h-24 overflow-hidden rounded-xl bg-muted sm:h-28"
    >
      <CollectionImage
        src={collection.img}
        name={collection.display_name}
        eager
        className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
      />
      <span
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(10,10,10,0.78),rgba(10,10,10,0.35)_60%,rgba(10,10,10,0.1))]"
      />

      <span className="relative flex w-full items-end justify-between gap-3 p-4 text-white">
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold">{collection.display_name}</span>
          {count > 0 && (
            <span className="text-xs text-white/75 tabular">
              {count} {count === 1 ? 'item' : 'items'}
            </span>
          )}
        </span>

        <ArrowRight
          aria-hidden
          className="h-4 w-4 shrink-0 text-white/80 transition-transform duration-300 group-hover:translate-x-0.5"
        />
      </span>
    </Link>
  );
}

'use client';

import { useWords } from '@/app/lib/words/use-words';
import { nudgeStyles } from '@mue/ui/motion-styles';
import { useRef } from 'react';
import Link from '@/app/components/Link';
import { Segmented } from '@mue/ui/segmented';
import { ArrowRight, FunnelX, Bookmark, Plus, Search, X } from 'lucide-react';

import type { MarketplaceCollection, MarketplaceItemSummary } from '@/app/lib/marketplace';
import { SavedProvider } from '@/app/lib/saved-context';
import { useEmbed } from '@/app/lib/embed-context';
import { cn } from '@/app/lib/utils';
import { Button } from '@/app/components/ui/Button';
import { Select, SelectContent, SelectItem, SelectTrigger } from '@/app/components/ui/Select';

import { PackGrid } from './PackGrid';
import { SearchField } from './SearchField';
import { CollectionImage } from './CollectionImage';
import { Pagination } from './explorer/Pagination';
import {
  useMarketplaceExplorer,
  PAGE_SIZE,
  SORT_OPTIONS,
} from './explorer/use-marketplace-explorer';
import { useI18n } from '@/app/lib/i18n/client';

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
    <SavedProvider>
      <MarketplaceExplorerContent {...props} />
    </SavedProvider>
  );
}

function MarketplaceExplorerContent({
  items,
  collections,
  randomCollections,
}: MarketplaceExplorerProps) {
  const x = useMarketplaceExplorer(items, collections);
  const { buildEmbedUrl } = useEmbed();
  const { say } = useWords();
  const { t } = useI18n();

  const authorCount = new Set(items.map((i) => i.author).filter(Boolean)).size;
  const gridTop = useRef<HTMLDivElement>(null);

  const goToPage = (p: number) => {
    x.setPage(p);

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    gridTop.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  };

  const showCollections =
    randomCollections.length > 0 && ['all', 'photo_packs'].includes(x.typeFilter);

  return (
    <>
      {!x.isEmbed && (
        <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-[2.5rem] text-foreground sm:text-5xl">
              {t('market.explorer.title')}
            </h1>
            <p className="mt-2 text-sm text-muted-foreground tabular">
              {t('market.explorer.totals', {
                items: t('market.explorer.items', { count: items.length }),
                authors: t('market.explorer.authors', { count: authorCount }),
              })}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {randomCollections.length === 0 && (
              <Button asChild variant="outline">
                <Link href="/marketplace/collections">{t('market.collections')}</Link>
              </Button>
            )}
            <Button asChild variant="outline">
              <Link href="/marketplace/authors">{t('market.authors')}</Link>
            </Button>
            <Button asChild>
              <Link href="/marketplace/create">
                <Plus className="h-4 w-4" />
                {t('market.create')}
              </Link>
            </Button>
          </div>
        </header>
      )}

      {showCollections && (
        <section aria-labelledby="featured-collections">
          <div className="mb-3 flex items-baseline justify-between gap-4">
            <h2 id="featured-collections" className={sectionTitle}>
              {say('discover.collections.featured')}
            </h2>
            <Link
              href={buildEmbedUrl('/marketplace/collections')}
              className="group shrink-0 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {say('discover.collections.see_all')}
              <span className="sr-only"> {say('categories.collections')}</span>
              <ArrowRight
                aria-hidden
                className={cn('ml-1.5 inline h-3.5 w-3.5', nudgeStyles.forward)}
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

          {x.corrected && x.filteredItems.length > 0 && (
            <p className="mb-3 text-sm text-muted-foreground" role="status">
              {say('discover.search.showing_for', { query: x.corrected })}
            </p>
          )}

          <PackGrid
            items={x.visibleItems}
            empty={
              <div className="flex flex-col items-center rounded-xl border border-dashed border-border px-6 py-16 text-center">
                <Search className="h-6 w-6 text-muted-foreground" aria-hidden />
                <h3 className="mt-4 text-lg font-semibold text-foreground">
                  {say('discover.search.nothing_found')}
                </h3>
                <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                  {x.showSavedOnly && !x.isSearching
                    ? say('discover.search.nothing_saved')
                    : x.isSearching
                      ? say('discover.search.no_matches', { query: x.query.trim() })
                      : say('discover.search.none')}
                </p>

                {x.everywhereCount > 0 && !x.showSavedOnly && (
                  <Button onClick={x.searchEverywhere} className="mt-6">
                    {say('discover.search.show_all', { count: x.everywhereCount })}
                  </Button>
                )}

                {x.hasActiveFilters && (
                  <Button variant="outline" onClick={x.resetFilters} className="mt-3">
                    <FunnelX className="h-4 w-4" />
                    {say('discover.search.clear_filters')}
                  </Button>
                )}
              </div>
            }
          />

          {x.isSearching && !x.showSavedOnly && x.filteredItems.length === 0 && (
            <>
              <h2 className={cn(sectionTitle, 'mt-10 mb-3')}>
                {say('discover.sort.options.most_downloaded')}
              </h2>
              <PackGrid items={x.popularItems} />
            </>
          )}

          {x.totalPages > 1 && (
            <div className="mt-10 flex flex-col items-center gap-3">
              <Pagination page={x.page} totalPages={x.totalPages} onChange={goToPage} />
              <span className="plate-caption tabular">
                {(x.page - 1) * PAGE_SIZE + 1}–{(x.page - 1) * PAGE_SIZE + x.visibleItems.length} /{' '}
                {x.filteredItems.length}
              </span>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

type Explorer = ReturnType<typeof useMarketplaceExplorer>;

function Toolbar({ x }: { x: Explorer }) {
  const { say, categoryOf } = useWords();
  const { t } = useI18n();
  const total = x.typeCounts.reduce((n, t) => n + t.count, 0);
  const tabs = [
    { type: 'all', label: say('discover.show.options.all'), count: total },
    ...x.typeCounts.map((t) => ({
      type: t.type,
      label: categoryOf(t.type),
      count: t.count,
    })),
  ];
  const sort = SORT_OPTIONS.find((o) => o.value === x.sortBy) ?? SORT_OPTIONS[0];
  const sortLabel = say(sort.label);

  return (
    <div className={x.isEmbed ? 'flex flex-wrap items-center gap-2' : 'border-b border-border'}>
      <SearchField
        value={x.query}
        onChange={x.setQuery}
        placeholder={x.isEmbed ? say('library.search') : t('market.explorer.search')}
        label={say('discover.search.label')}
        className={x.isEmbed ? 'min-w-0 flex-1 basis-60' : undefined}
      />

      <div className={cn('flex flex-wrap items-center gap-x-2', !x.isEmbed && 'mt-3 sm:gap-x-4')}>
        {x.isEmbed ? (
          <>
            <Segmented
              label={say('discover.show.title')}
              value={x.showSavedOnly ? 'saved' : 'all'}
              onChange={(value) => x.setShowSavedOnly(value === 'saved')}
              options={[
                {
                  value: 'all',
                  label: (
                    <CountedLabel
                      label={say('discover.show.options.all')}
                      count={x.matchingCount}
                    />
                  ),
                },
                {
                  value: 'saved',
                  label: (
                    <CountedLabel
                      label={say('discover.show.options.saved')}
                      count={x.savedLoaded ? x.matchingSavedCount : 0}
                    />
                  ),
                  icon: (
                    <Bookmark
                      className={cn('max-sm:hidden', x.showSavedOnly && 'fill-current text-brand')}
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
            aria-label={t('market.explorer.filter')}
            className="flex min-w-0 basis-full flex-wrap items-center gap-1 sm:-mb-px sm:basis-0 sm:flex-1 sm:flex-nowrap sm:overflow-x-auto sm:[scrollbar-width:none]"
          >
            {tabs.map((t) => (
              <TabButton
                key={t.type}
                active={!x.showSavedOnly && x.typeFilter === t.type}
                onClick={() => {
                  x.setShowSavedOnly(false);
                  x.setTypeFilter(t.type);
                }}
              >
                {t.label}
                <CountBadge active={!x.showSavedOnly && x.typeFilter === t.type}>
                  {t.count}
                </CountBadge>
              </TabButton>
            ))}

            <TabButton
              active={x.showSavedOnly}
              onClick={() => {
                if (!x.showSavedOnly) x.setTypeFilter('all');
                x.setShowSavedOnly(!x.showSavedOnly);
              }}
            >
              <Bookmark
                className={cn('h-3.5 w-3.5', x.showSavedOnly && 'fill-current text-brand')}
              />
              {say('discover.show.options.saved')}
              {x.savedLoaded && x.savedCount > 0 && (
                <CountBadge active={x.showSavedOnly}>{x.savedCount}</CountBadge>
              )}
            </TabButton>

            <CollectionChip x={x} />
          </div>
        )}

        <Select value={x.sortBy} onValueChange={x.setSortBy}>
          <SelectTrigger
            aria-label={`${say('library.sort.title')}: ${sortLabel}`}
            className={cn(
              'shrink-0 gap-1.5 font-medium',
              !x.isEmbed &&
                'ml-auto bg-transparent px-2 hover:bg-muted hover:ring-transparent max-sm:order-first',
            )}
          >
            {!x.isEmbed && (
              <span className="hidden text-muted-foreground sm:inline">
                {t('market.explorer.sort')}
              </span>
            )}
            <span>{sortLabel}</span>
          </SelectTrigger>
          <SelectContent align="end">
            {SORT_OPTIONS.map((o) => (
              <SelectItem key={o.value} value={o.value}>
                {say(o.label)}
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
  const { say } = useWords();
  const { t } = useI18n();

  const items = say('discover.counts.items', { count: x.filteredItems.length });
  const query = !x.isEmbed && x.isSearching && !x.corrected ? x.query.trim() : '';
  const name = (!x.isEmbed && x.collectionFilterLabel) || '';

  const text = query
    ? name
      ? t('market.explorer.matching_within', { items, query, name })
      : t('market.explorer.matching', { items, query })
    : name
      ? t('market.explorer.within', { items, name })
      : items;

  return (
    <p className={cn('text-sm text-muted-foreground tabular', className)} aria-live="polite">
      {text}
    </p>
  );
}

function CollectionChip({ x }: { x: Explorer }) {
  const { say } = useWords();

  if (!x.collectionFilterLabel) return null;

  return (
    <span className="flex shrink-0 items-center gap-1 rounded-full bg-muted py-1 pr-1 pl-3 text-sm text-foreground">
      {x.collectionFilterLabel}
      <button
        type="button"
        onClick={() => x.setCollectionFilter(null)}
        className="grid h-6 w-6 place-items-center rounded-full text-muted-foreground hover:bg-background hover:text-foreground"
        aria-label={say('discover.search.stop_filtering', { name: x.collectionFilterLabel })}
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
  const { say } = useWords();
  const count = items.filter((i) => i.in_collections.includes(collection.name)).length;

  return (
    <Link
      href={buildEmbedUrl(`/marketplace/collection/${encodeURIComponent(collection.name)}`)}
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
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(10,10,10,0.9),rgba(10,10,10,0.6)_60%,rgba(10,10,10,0.45))]"
      />

      <span className="relative flex w-full items-end justify-between gap-3 p-4 text-white">
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold">{collection.display_name}</span>
          {count > 0 && (
            <span className="text-xs text-white/75 tabular">
              {say('discover.counts.items', { count })}
            </span>
          )}
        </span>

        <ArrowRight
          aria-hidden
          className={cn('h-4 w-4 shrink-0 text-white/80', nudgeStyles.forward)}
        />
      </span>
    </Link>
  );
}

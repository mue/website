import { CategoriesOf, Say } from '@/app/lib/words/Say';
import { nudgeStyles } from '@mue/ui/motion-styles';
import { cn } from '@/app/lib/utils';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { MarketplaceBreadcrumb } from '@/app/[locale]/(marketplace)/marketplace/_components/MarketplaceBreadcrumb';
import { BreadcrumbTracker } from '@/app/[locale]/(marketplace)/marketplace/_components/BreadcrumbTracker';
import { MarketplaceHeader } from '@/app/[locale]/(marketplace)/marketplace/_components/MarketplaceHeader';
import { CollectionImage } from '@/app/[locale]/(marketplace)/marketplace/_components/CollectionImage';

import { getMarketplaceCollections, getMarketplaceItems } from '@/app/lib/marketplace';
import { embedUrl, isEmbedded, showsWidgets, type EmbedSearch } from '@/app/lib/embed';
import { OG_DEFAULTS, SITE_URL } from '@/app/lib/constants/site';

export const dynamic = 'force-dynamic';

type PageProps = {
  searchParams: Promise<EmbedSearch>;
};

async function load(withWidgets: boolean) {
  const [collections, allItems] = await Promise.all([
    getMarketplaceCollections(),
    getMarketplaceItems(),
  ]);

  const items = allItems.filter((item) => withWidgets || item.type !== 'widgets');
  const collectionsWithMetadata = collections.map((collection) => {
    const collectionItems = items.filter((item) => item.in_collections.includes(collection.name));
    const types = [...new Set(collectionItems.map((item) => item.type))];

    return { ...collection, contentTypes: types, itemCount: collectionItems.length };
  });

  const sortedCollections = collectionsWithMetadata
    .filter((c) => c.itemCount > 0)
    .sort((a, b) => {
      if (b.itemCount !== a.itemCount) return b.itemCount - a.itemCount;
      return a.display_name.localeCompare(b.display_name);
    });

  return { sortedCollections };
}

export const metadata: Metadata = {
  alternates: { canonical: '/marketplace/collections' },
  title: 'Photo and quote collections for your new tab | Mue',
  description:
    'Photo and quote packs for your new tab page, grouped by theme: cities, seasons, supercars, wonders of the world and more.',
  openGraph: {
    ...OG_DEFAULTS,
    title: 'Collections – Marketplace',
    description:
      'Photo and quote packs for your new tab page, grouped by theme: cities, seasons, supercars, wonders of the world and more.',
    url: `${SITE_URL}/marketplace/collections`,
  },
};

export default async function CollectionsPage({ searchParams }: PageProps) {
  const search = await searchParams;
  const { sortedCollections } = await load(showsWidgets(search));
  const isEmbed = isEmbedded(search);

  const href = (name: string) => {
    return embedUrl(`/marketplace/collection/${encodeURIComponent(name)}`, search) as any;
  };

  const meta = (c: (typeof sortedCollections)[number]) => (
    <>
      <Say id="discover.counts.items" values={{ count: c.itemCount }} />
      {c.contentTypes.length > 0 && ' · '}
      <CategoriesOf types={c.contentTypes} separator=" · " />
    </>
  );

  return (
    <div
      className={`animate-page-in mx-auto flex min-h-screen w-full max-w-7xl flex-col ${
        isEmbed ? 'gap-6 px-4 py-6' : 'gap-10 px-6 pt-4 pb-24 sm:pt-8 lg:px-8'
      }`}
    >
      <div className="flex flex-col gap-8">
        {!isEmbed && <MarketplaceBreadcrumb type="collections" />}
        <BreadcrumbTracker
          breadcrumbs={[{ label: 'Marketplace', href: '/marketplace' }, { label: 'Collections' }]}
        />

        <MarketplaceHeader
          compact={isEmbed}
          title={<Say id="discover.collections.title" />}
          description={
            <Say
              id="discover.collections.description"
              values={{ count: sortedCollections.length }}
            />
          }
        />
      </div>

      {sortedCollections.length > 0 && (
        <ul role="list" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sortedCollections.map((collection, i) => (
            <li key={collection.name}>
              <Link
                href={href(collection.name)}
                className="group relative flex aspect-[4/3] overflow-hidden rounded-xl bg-muted"
              >
                <CollectionImage
                  src={collection.img}
                  name={collection.display_name}
                  eager={i < 3}
                  className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
                <span
                  aria-hidden
                  className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,10,10,0.9),rgba(10,10,10,0.6)_55%,rgba(10,10,10,0.45))]"
                />

                <span className="relative mt-auto block w-full p-5 text-white">
                  <span className="block text-lg leading-snug font-bold">
                    {collection.display_name}
                  </span>
                  {collection.description && (
                    <span className="mt-1 line-clamp-2 text-sm text-white/75">
                      {collection.description}
                    </span>
                  )}
                  <span className="mt-3 flex items-center justify-between gap-3 text-xs text-white/70 tabular">
                    <span className="truncate">{meta(collection)}</span>
                    <ArrowRight
                      aria-hidden
                      className={cn('h-4 w-4 shrink-0', nudgeStyles.forward)}
                    />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

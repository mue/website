import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { ArrowRight } from 'lucide-react';
import Loading from './loading';

import { MarketplaceBreadcrumb } from '@/app/(marketplace)/marketplace/_components/MarketplaceBreadcrumb';
import { BreadcrumbTracker } from '@/app/(marketplace)/marketplace/_components/BreadcrumbTracker';
import { MarketplaceHeader } from '@/app/(marketplace)/marketplace/_components/MarketplaceHeader';
import { CollectionImage } from '@/app/(marketplace)/marketplace/_components/CollectionImage';

import { getMarketplaceTypeLabel } from '@/app/lib/marketplace';
import { getMarketplaceCollections, getMarketplaceItems } from '@/app/server/api/marketplace';
import { OG_DEFAULTS, SITE_URL } from '@/app/lib/constants/site';

type PageProps = {
  searchParams: Promise<{ embed?: string; preview?: string }>;
};

async function load() {
  const [collections, items] = await Promise.all([
    getMarketplaceCollections(),
    getMarketplaceItems(),
  ]);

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
  title: 'Collections – Marketplace | Mue',
  description: 'Browse all collections in the Mue marketplace.',
  openGraph: {
    ...OG_DEFAULTS,
    title: 'Collections – Marketplace',
    description: 'Browse all collections in the Mue marketplace.',
    url: `${SITE_URL}/marketplace/collections`,
  },
};
async function CollectionsContent({ searchParams }: PageProps) {
  const loaderData = await load();
  const { sortedCollections } = loaderData;
  const { embed, preview } = await searchParams;
  const isEmbed = embed === 'true';
  const isPreview = preview === 'true';

  const buildEmbedUrl = (path: string) => {
    if (!isEmbed) return path;
    const params = isPreview ? 'embed=true&preview=true' : 'embed=true';
    return `${path}?${params}`;
  };

  const href = (name: string) =>
    buildEmbedUrl(`/marketplace/collection/${encodeURIComponent(name)}`) as any;
  const meta = (c: (typeof sortedCollections)[number]) =>
    [
      `${c.itemCount} ${c.itemCount === 1 ? 'item' : 'items'}`,
      ...c.contentTypes.map(getMarketplaceTypeLabel),
    ].join(' · ');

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
          title="All Collections"
          description={`Browse ${sortedCollections.length} curated collections of marketplace items.`}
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
                  className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,10,10,0.88),rgba(10,10,10,0.35)_55%,transparent)]"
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
                      className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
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

export default function CollectionsPage({ searchParams }: PageProps) {
  return (
    <Suspense fallback={<Loading />}>
      <CollectionsContent searchParams={searchParams} />
    </Suspense>
  );
}

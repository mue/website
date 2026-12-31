import type { Metadata } from 'next';
import { Suspense } from 'react';
import { preload } from 'react-dom';

import { MarketplaceExplorer } from '@/app/[locale]/(marketplace)/marketplace/_components/Explorer';
import { MarketplaceLoadingSkeleton } from '@/app/[locale]/(marketplace)/marketplace/_components/MarketplaceLoadingSkeleton';

import { COLLECTION_WIDTH, sizedPhoto } from '@/app/lib/image-size';
import { markdownAlternate } from '@/app/lib/markdown';
import { isEmbedded, showsWidgets, type EmbedSearch } from '@/app/lib/embed';
import { getMarketplaceCollections, getMarketplaceItems } from '@/app/lib/marketplace';

function hashString(str: string) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seededShuffle<T>(arr: T[], seed: number): T[] {
  const a = [...arr];

  for (let i = a.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    const j = seed % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }

  return a;
}

export const dynamic = 'force-dynamic';

type PageProps = {
  searchParams: Promise<EmbedSearch>;
};

async function load(withWidgets: boolean) {
  const [collections, allItems] = await Promise.all([
    getMarketplaceCollections(),
    getMarketplaceItems(true),
  ]);

  const items = allItems.filter((item) => withWidgets || item.type !== 'widgets');
  const highlightCandidates = collections.filter(
    (c) => c.img && items.filter((item) => item.in_collections.includes(c.name)).length > 1,
  );
  const now = new Date();

  const seedKey = `${now.getUTCFullYear()}-${now.getUTCMonth()}-${now.getUTCDate()}-${now.getUTCHours()}`;
  const seed = hashString(seedKey);

  const shuffled = seededShuffle(highlightCandidates, seed);

  const randomCollections = shuffled.slice(0, 3).map((collection) => {
    const collectionItems = items.filter((item) => item.in_collections.includes(collection.name));
    const types = [...new Set(collectionItems.map((item) => item.type))];
    return { ...collection, contentTypes: types };
  });

  return { collections, items, randomCollections };
}

const DESCRIPTION =
  'Free photo packs, quote packs, setups and widgets for the Mue new tab page, made by the community.';

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const { q } = (await searchParams) as { q?: string };

  return {
    alternates: { canonical: '/marketplace', ...markdownAlternate('/marketplace') },
    title: 'Photos, quotes and widgets | Mue Marketplace',
    description: DESCRIPTION,
    // Search results stay out of search engines, which would index endless versions
    robots: q ? { index: false, follow: true } : undefined,
  };
}
export default async function MarketplacePage({ searchParams }: PageProps) {
  const search = await searchParams;
  const loaderData = await load(showsWidgets(search));

  const { collections, items, randomCollections } = loaderData;
  randomCollections.forEach(
    (c) => c.img && preload(sizedPhoto(c.img, COLLECTION_WIDTH), { as: 'image' }),
  );

  const isEmbed = isEmbedded(search);

  return (
    <div
      className={`animate-page-in mx-auto flex w-full max-w-7xl flex-col ${
        isEmbed
          ? 'min-h-screen gap-8 px-4 pt-6 pb-12'
          : 'min-h-screen gap-10 px-6 pt-16 pb-24 sm:pt-24 lg:px-8'
      }`}
    >
      <Suspense fallback={<MarketplaceLoadingSkeleton />}>
        <MarketplaceExplorer
          items={items}
          collections={collections}
          randomCollections={randomCollections}
        />
      </Suspense>
    </div>
  );
}

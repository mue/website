import type { Metadata } from 'next';
import { Suspense } from 'react';
import { preload } from 'react-dom';

import { MarketplaceExplorer } from '@/app/(marketplace)/marketplace/_components/Explorer';
import { MarketplaceLoadingSkeleton } from '@/app/(marketplace)/marketplace/_components/MarketplaceLoadingSkeleton';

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

// marketplace data comes live from api.muetab.com on every request
export const dynamic = 'force-dynamic';

type PageProps = {
  searchParams: Promise<{ embed?: string; preview?: string }>;
};

async function load() {
  const [collections, items] = await Promise.all([
    getMarketplaceCollections(),
    getMarketplaceItems(true),
  ]);

  const highlightCandidates = collections.filter((c) => c.img);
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

const DESCRIPTION = 'Browse the full catalogue of Mue marketplace packs, presets, and quotes.';

export const metadata: Metadata = {
  alternates: { canonical: '/marketplace' },
  title: 'Marketplace | Mue',
  description: DESCRIPTION,
  openGraph: { title: 'Marketplace | Mue', description: DESCRIPTION },
};
export default async function MarketplacePage({ searchParams }: PageProps) {
  const loaderData = await load();
  const { collections, items, randomCollections } = loaderData;
  // the featured collection images are above the fold
  randomCollections.forEach((c) => c.img && preload(c.img, { as: 'image' }));
  const { embed } = await searchParams;
  const isEmbed = embed === 'true';

  return (
    <div
      className={`animate-page-in mx-auto flex w-full max-w-7xl flex-col ${
        isEmbed
          ? 'h-screen gap-4 px-4 py-6'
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

import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Suspense } from 'react';
import { Info } from 'lucide-react';
import { notFound } from 'next/navigation';
import Loading from './loading';

import { MarketplaceBreadcrumb } from '@/app/(marketplace)/marketplace/_components/MarketplaceBreadcrumb';
import { BreadcrumbTracker } from '@/app/(marketplace)/marketplace/_components/BreadcrumbTracker';
import { NoCollectionItemsEmptyState } from '@/app/(marketplace)/marketplace/_components/EmptyState';
import { PackGrid } from '@/app/(marketplace)/marketplace/_components/PackGrid';

import { getMarketplaceCollection } from '@/app/server/api/marketplace';
import { FavoritesProvider } from '@/app/lib/favorites-context';
import { OG_DEFAULTS, SITE_URL } from '@/app/lib/constants/site';

type PageProps = {
  params: Promise<{ collection: string }>;
  searchParams: Promise<{ embed?: string; preview?: string }>;
};

async function load(params: { collection: string }) {
  try {
    const data = await getMarketplaceCollection(params.collection);
    return { data };
  } catch {
    notFound();
  }
}

export async function generateMetadata({ params }: Pick<PageProps, 'params'>): Promise<Metadata> {
  const { data } = await load(await params);
  const description =
    data.description ??
    `Browse all items inside the ${data.display_name} collection on the Mue marketplace.`;
  const url = `${SITE_URL}/marketplace/collection/${encodeURIComponent(data.name)}`;
  return {
    title: `${data.display_name} – Marketplace collection | Mue`,
    description,
    alternates: { canonical: url },
    openGraph: {
      ...OG_DEFAULTS,
      title: `${data.display_name} – Marketplace collection`,
      description,
      url,
    },
  };
}
async function CollectionContent({ params, searchParams }: PageProps) {
  const loaderData = await load(await params);
  const { data } = loaderData;
  const { embed, preview } = await searchParams;
  const isEmbed = embed === 'true';
  const isPreview = preview === 'true';

  const buildEmbedUrl = (path: string, hasExistingParams = false) => {
    if (!isEmbed) return path;
    const separator = hasExistingParams ? '&' : '?';
    const params = isPreview ? 'embed=true&preview=true' : 'embed=true';
    return `${path}${separator}${params}`;
  };

  const items = (data.items ?? [])
    .slice()
    .sort((a, b) => a.display_name.localeCompare(b.display_name));
  const hasItems = items.length > 0;

  return (
    <FavoritesProvider>
      <div
        className={`animate-page-in mx-auto flex min-h-screen w-full max-w-7xl flex-col ${
          isEmbed ? 'gap-6 px-4 py-6' : 'gap-12 px-6 pt-4 pb-24 sm:pt-8 lg:px-8'
        }`}
      >
        <div className="flex flex-col gap-8">
          {!isEmbed && (
            <MarketplaceBreadcrumb type="collection" collectionName={data.display_name} />
          )}
          <BreadcrumbTracker
            breadcrumbs={[
              { label: 'Marketplace', href: '/marketplace' },
              {
                label: 'Collections',
                href: buildEmbedUrl('/marketplace/collections'),
              },
              { label: data.display_name },
            ]}
          />

          {/* the collection's photo carries the page, the title set over its foot */}
          <header
            className={`relative flex overflow-hidden rounded-2xl bg-ink ${
              isEmbed ? 'min-h-48' : 'min-h-72 sm:min-h-96'
            }`}
          >
            {data.img && (
              <Image
                src={data.img}
                alt=""
                fill
                unoptimized
                loading="eager"
                fetchPriority="high"
                className="animate-cover-settle object-cover"
              />
            )}
            <span
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,10,10,0.88),rgba(10,10,10,0.35)_50%,rgba(10,10,10,0.05))]"
            />
            <div
              className={`relative mt-auto max-w-3xl text-white ${isEmbed ? 'p-5' : 'p-6 sm:p-10'}`}
            >
              <h1
                className={`font-display text-balance ${
                  isEmbed ? 'text-3xl' : 'text-[2.5rem] sm:text-6xl'
                }`}
              >
                {data.display_name}
              </h1>
              {data.description && (
                <p
                  className={`mt-4 max-w-xl text-pretty text-white/80 ${
                    isEmbed ? 'line-clamp-2 text-sm' : 'text-base sm:text-lg'
                  }`}
                >
                  {data.description}
                </p>
              )}
              <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/75">
                <span className="tabular">
                  {hasItems
                    ? `${items.length} ${items.length === 1 ? 'pack' : 'packs'}`
                    : 'No packs yet'}
                </span>
                {data.news && (
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-medium text-white">
                    Latest update
                  </span>
                )}
                {data.news_link && (
                  <Link
                    href={data.news_link as any}
                    className="font-medium text-white underline underline-offset-4 hover:text-white/80"
                  >
                    Read announcement
                  </Link>
                )}
              </p>
            </div>
          </header>
        </div>

        {hasItems ? <PackGrid items={items} /> : <NoCollectionItemsEmptyState />}

        {!isEmbed && (
          <p className="flex w-fit max-w-full items-start gap-2.5 rounded-xl bg-muted px-4 py-3 text-sm text-muted-foreground">
            <Info aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              Want to expand this collection? Contribute on the{' '}
              <a
                href="https://github.com/mue/marketplace"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-brand-ink underline-offset-4 hover:underline"
              >
                Mue GitHub
              </a>
              .
            </span>
          </p>
        )}
      </div>
    </FavoritesProvider>
  );
}

export default function CollectionPage({ params, searchParams }: PageProps) {
  return (
    <Suspense fallback={<Loading />}>
      <CollectionContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}

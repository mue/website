import type { Metadata } from 'next';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { Info } from 'lucide-react';
import Loading from './loading';

import { MarketplaceBreadcrumb } from '@/app/(marketplace)/marketplace/_components/MarketplaceBreadcrumb';
import { BreadcrumbTracker } from '@/app/(marketplace)/marketplace/_components/BreadcrumbTracker';
import { MarketplaceHeader } from '@/app/(marketplace)/marketplace/_components/MarketplaceHeader';
import { PackGrid } from '@/app/(marketplace)/marketplace/_components/PackGrid';

import {
  getMarketplaceTypeLabel,
  getInitials,
  slugifyAuthor,
  deslugifyAuthor,
} from '@/app/lib/marketplace';
import { getMarketplaceItems } from '@/app/server/api/marketplace';
import { FavoritesProvider } from '@/app/lib/favorites-context';
import { OG_DEFAULTS, SITE_URL } from '@/app/lib/constants/site';

type PageProps = {
  params: Promise<{ author: string }>;
  searchParams: Promise<{ embed?: string; preview?: string }>;
};

async function load(params: { author: string }) {
  const allItems = await getMarketplaceItems();
  const items = allItems.filter(
    (item) => item.author && slugifyAuthor(item.author) === params.author.toLowerCase(),
  );

  if (items.length === 0) notFound();

  const authorName = items[0]?.author || deslugifyAuthor(params.author);
  return { items, authorName };
}

export async function generateMetadata({ params }: Pick<PageProps, 'params'>): Promise<Metadata> {
  const resolved = await params;
  const { authorName } = await load(resolved);
  const description = `Browse all marketplace items created by ${authorName}.`;
  return {
    title: `${authorName} – Marketplace | Mue`,
    description,
    alternates: {
      canonical: `/marketplace/author/${encodeURIComponent(resolved.author.toLowerCase())}`,
    },
    openGraph: {
      ...OG_DEFAULTS,
      title: `${authorName} – Marketplace`,
      description,
      url: `${SITE_URL}/marketplace/author/${encodeURIComponent(resolved.author.toLowerCase())}`,
    },
  };
}
async function AuthorContent({ params, searchParams }: PageProps) {
  const loaderData = await load(await params);
  const { items, authorName } = loaderData;
  const { embed, preview } = await searchParams;
  const isEmbed = embed === 'true';
  const isPreview = preview === 'true';

  const buildEmbedUrl = (path: string) => {
    if (!isEmbed) return path;
    const params = isPreview ? 'embed=true&preview=true' : 'embed=true';
    return `${path}?${params}`;
  };

  const types = [...new Set(items.map((i) => getMarketplaceTypeLabel(i.type)))];

  return (
    <FavoritesProvider>
      <div
        className={`animate-page-in mx-auto flex min-h-screen w-full max-w-7xl flex-col ${
          isEmbed ? 'gap-6 px-4 py-6' : 'gap-12 px-6 pt-4 pb-24 sm:pt-8 lg:px-8'
        }`}
      >
        <div className="flex flex-col gap-8">
          {!isEmbed && <MarketplaceBreadcrumb type="author" authorName={authorName} />}
          <BreadcrumbTracker
            breadcrumbs={[
              { label: 'Marketplace', href: '/marketplace' },
              { label: 'Authors', href: buildEmbedUrl('/marketplace/authors') },
              { label: authorName },
            ]}
          />

          <MarketplaceHeader
            compact={isEmbed}
            mark={
              <span
                aria-hidden
                className={`grid shrink-0 place-items-center rounded-2xl bg-ink font-display text-white dark:bg-muted ${
                  isEmbed ? 'h-14 w-14 text-xl' : 'h-20 w-20 text-3xl sm:h-24 sm:w-24'
                }`}
              >
                {getInitials(authorName)}
              </span>
            }
            title={authorName}
            description={
              <span className="tabular">
                {items.length} {items.length === 1 ? 'pack' : 'packs'} · {types.join(', ')}
              </span>
            }
          />

          <p className="flex w-fit max-w-full items-start gap-2.5 rounded-xl bg-muted px-4 py-3 text-sm text-muted-foreground">
            <Info aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              Packs are matched by author name, so a pack from someone with the same name may turn
              up here.
            </span>
          </p>
        </div>

        <PackGrid items={items} hideAuthor />
      </div>
    </FavoritesProvider>
  );
}

export default function AuthorPage({ params, searchParams }: PageProps) {
  return (
    <Suspense fallback={<Loading />}>
      <AuthorContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}

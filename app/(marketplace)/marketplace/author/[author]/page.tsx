import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Info } from 'lucide-react';

import { MarketplaceBreadcrumb } from '@/app/(marketplace)/marketplace/_components/MarketplaceBreadcrumb';
import { BreadcrumbTracker } from '@/app/(marketplace)/marketplace/_components/BreadcrumbTracker';
import { MarketplaceHeader } from '@/app/(marketplace)/marketplace/_components/MarketplaceHeader';
import { PackGrid } from '@/app/(marketplace)/marketplace/_components/PackGrid';

import {
  getMarketplaceItems,
  getMarketplaceTypeLabel,
  getInitials,
  slugifyAuthor,
  deslugifyAuthor,
} from '@/app/lib/marketplace';
import { FavoritesProvider } from '@/app/lib/favorites-context';
import { embedUrl, isEmbedded, showsWidgets, type EmbedSearch } from '@/app/lib/embed';
import { OG_DEFAULTS, SITE_URL } from '@/app/lib/constants/site';

export const dynamic = 'force-dynamic';

type PageProps = {
  params: Promise<{ author: string }>;
  searchParams: Promise<EmbedSearch>;
};

async function load(params: { author: string }, withWidgets = true) {
  const allItems = await getMarketplaceItems();
  const items = allItems.filter(
    (item) =>
      (withWidgets || item.type !== 'widgets') &&
      item.author &&
      slugifyAuthor(item.author) === params.author.toLowerCase(),
  );

  if (items.length === 0) notFound();

  const authorName = items[0]?.author || deslugifyAuthor(params.author);
  return { items, authorName };
}

export async function generateMetadata({ params }: Pick<PageProps, 'params'>): Promise<Metadata> {
  const resolved = await params;
  const { items, authorName } = await load(resolved);
  const names = items.map((item) => item.display_name);

  const description =
    names.length === 1
      ? `${names[0]}, made by ${authorName} for the Mue new tab page.`
      : `${names.length} free items for the Mue new tab page by ${authorName}, including ${names.slice(0, 3).join(', ')}.`;

  return {
    title: `${authorName} – New tab packs and widgets | Mue`,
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
export default async function AuthorPage({ params, searchParams }: PageProps) {
  const search = await searchParams;
  const { items, authorName } = await load(await params, showsWidgets(search));
  const isEmbed = isEmbedded(search);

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
              { label: 'Authors', href: embedUrl('/marketplace/authors', search) },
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
                {items.length} {items.length === 1 ? 'item' : 'items'} · {types.join(', ')}
              </span>
            }
          />

          <p className="flex w-fit max-w-full items-start gap-2.5 rounded-xl bg-muted px-4 py-3 text-sm text-muted-foreground">
            <Info aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              Items are matched by author name, so something from another person with the same name
              may turn up here.
            </span>
          </p>
        </div>

        <PackGrid items={items} hideAuthor />
      </div>
    </FavoritesProvider>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { MarketplaceBreadcrumb } from '@/app/(marketplace)/marketplace/_components/MarketplaceBreadcrumb';
import { BreadcrumbTracker } from '@/app/(marketplace)/marketplace/_components/BreadcrumbTracker';
import { MarketplaceHeader } from '@/app/(marketplace)/marketplace/_components/MarketplaceHeader';
import { PackGrid } from '@/app/(marketplace)/marketplace/_components/PackGrid';
import { BreadcrumbJsonLd } from '@/app/components/JsonLd';
import { Button } from '@/app/components/ui/Button';

import {
  getMarketplaceItems,
  getMarketplaceTypeLabel,
  isMarketplaceKind,
  MARKETPLACE_KINDS,
} from '@/app/lib/marketplace';
import { MUE_8_IS_OUT, OG_DEFAULTS, SITE_URL } from '@/app/lib/constants/site';
import { markdownAlternate } from '@/app/lib/markdown';
import { FavoritesProvider } from '@/app/lib/favorites-context';
import { isEmbedded, showsWidgets, type EmbedSearch } from '@/app/lib/embed';

export const dynamic = 'force-dynamic';

type PageProps = {
  params: Promise<{ category: string }>;
  searchParams: Promise<EmbedSearch>;
};

export async function generateMetadata({ params }: Pick<PageProps, 'params'>): Promise<Metadata> {
  const { category } = await params;
  if (!isMarketplaceKind(category)) notFound();

  const { title, description } = MARKETPLACE_KINDS[category];
  const url = `${SITE_URL}/marketplace/${category}`;

  return {
    title: `${title} | Mue`,
    description,
    alternates: { canonical: url, ...markdownAlternate(`/marketplace/${category}`) },
    openGraph: { ...OG_DEFAULTS, title, description, url },
  };
}

export default async function MarketplaceKindPage({ params, searchParams }: PageProps) {
  const { category } = await params;
  const search = await searchParams;
  const isEmbed = isEmbedded(search);

  if (!isMarketplaceKind(category)) notFound();

  const { type, title, intro } = MARKETPLACE_KINDS[category];
  if (type === 'widgets' && !showsWidgets(search)) notFound();

  const items = (await getMarketplaceItems())
    .filter((item) => item.type === type)
    .sort((a, b) => a.display_name.localeCompare(b.display_name));

  const label = getMarketplaceTypeLabel(type);
  const others = Object.entries(MARKETPLACE_KINDS).filter(([kind]) => kind !== category);

  return (
    <FavoritesProvider>
      <div
        className={`animate-page-in mx-auto flex min-h-screen w-full max-w-7xl flex-col ${
          isEmbed ? 'gap-6 px-4 py-6' : 'gap-10 px-6 pt-4 pb-24 sm:pt-8 lg:px-8'
        }`}
      >
        <BreadcrumbJsonLd
          items={[
            { position: 1, name: 'Home', item: `${SITE_URL}/` },
            { position: 2, name: 'Marketplace', item: `${SITE_URL}/marketplace` },
            { position: 3, name: label, item: `${SITE_URL}/marketplace/${category}` },
          ]}
        />

        <div className="flex flex-col gap-8">
          {!isEmbed && <MarketplaceBreadcrumb type="category" categoryType={type} />}
          <BreadcrumbTracker
            breadcrumbs={[{ label: 'Marketplace', href: '/marketplace' }, { label }]}
          />

          <MarketplaceHeader
            compact={isEmbed}
            title={title}
            description={
              <>
                {intro} There {items.length === 1 ? 'is' : 'are'} {items.length}, all free.
                {type === 'widgets' &&
                  !MUE_8_IS_OUT &&
                  ' They need Mue 8, which isn’t out yet, so for now you can look but not add them.'}
              </>
            }
          />
        </div>

        <PackGrid items={items} />

        {!isEmbed && (
          <section className="flex flex-col gap-6 rounded-2xl bg-muted p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-lg font-bold">New to Mue?</h2>
              <p className="mt-1 max-w-xl text-muted-foreground">
                Mue is a free extension that replaces your new tab page. Add it to your browser,
                open Discover in its settings and pick what you like.
              </p>
            </div>
            <Button size="lg" asChild>
              <Link href="/download">Get Mue</Link>
            </Button>
          </section>
        )}

        {!isEmbed && (
          <nav aria-label="More from the marketplace">
            <h2 className="text-lg font-bold">More from the marketplace</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {others.map(([kind, { type: other }]) => (
                <li key={kind}>
                  <Button variant="outline" asChild>
                    <Link href={`/marketplace/${kind}` as any}>
                      {getMarketplaceTypeLabel(other)}
                    </Link>
                  </Button>
                </li>
              ))}
              <li>
                <Button variant="outline" asChild>
                  <Link href="/marketplace/themes">Themes</Link>
                </Button>
              </li>
              <li>
                <Button variant="outline" asChild>
                  <Link href="/marketplace/collections">Collections</Link>
                </Button>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </FavoritesProvider>
  );
}

import { Say } from '@/app/lib/words/Say';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from '@/app/components/Link';
import { Info } from 'lucide-react';
import { notFound } from 'next/navigation';

import { MarketplaceBreadcrumb } from '@/app/[locale]/(marketplace)/marketplace/_components/MarketplaceBreadcrumb';
import { BreadcrumbTracker } from '@/app/[locale]/(marketplace)/marketplace/_components/BreadcrumbTracker';
import { NoCollectionItemsEmptyState } from '@/app/[locale]/(marketplace)/marketplace/_components/EmptyState';
import { PackGrid } from '@/app/[locale]/(marketplace)/marketplace/_components/PackGrid';

import { shownPhoto } from '@/app/lib/image-size';
import { getMarketplaceCollection, isMissing } from '@/app/lib/marketplace';
import { SavedProvider } from '@/app/lib/saved-context';
import { embedUrl, isEmbedded, showsWidgets, type EmbedSearch } from '@/app/lib/embed';
import { OG_DEFAULTS, SITE_URL } from '@/app/lib/constants/site';
import { localizedMetadata } from '@/app/lib/i18n/metadata';
import { getI18n } from '@/app/lib/i18n/server';
import { T } from '@/app/lib/i18n/client';

export const dynamic = 'force-dynamic';

type PageProps = {
  params: Promise<{ collection: string }>;
  searchParams: Promise<EmbedSearch>;
};

async function load(params: { collection: string }) {
  try {
    const data = await getMarketplaceCollection(params.collection);
    return { data };
  } catch (error) {
    if (isMissing(error)) notFound();
    throw error;
  }
}

export async function generateMetadata({ params }: Pick<PageProps, 'params'>): Promise<Metadata> {
  const { data } = await load(await params);
  const names = (data.items ?? []).map((item) => item.display_name);
  const about = data.description?.trim().replace(/[^.!?…]$/, '$&.');
  const path = `/marketplace/collection/${encodeURIComponent(data.name)}`;

  return localizedMetadata(path, (t) => {
    const packs = t('market.collection.packs', {
      count: names.length,
      names: names.slice(0, 3).join(', '),
    });

    const title = t('market.collection.title', { name: data.display_name });
    const description = [about, names.length > 0 && packs].filter(Boolean).join(' ');

    return {
      title,
      description,
      openGraph: { ...OG_DEFAULTS, title, description, url: `${SITE_URL}${path}` },
    };
  });
}

export default async function CollectionPage({ params, searchParams }: PageProps) {
  const loaderData = await load(await params);
  const { data } = loaderData;
  const search = await searchParams;
  const isEmbed = isEmbedded(search);
  const withWidgets = showsWidgets(search);
  const { t } = await getI18n();

  const items = (data.items ?? [])
    .filter((item) => withWidgets || item.type !== 'widgets')
    .sort((a, b) => a.display_name.localeCompare(b.display_name));
  const hasItems = items.length > 0;

  return (
    <SavedProvider>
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
              { label: t('market.name'), href: '/marketplace' },
              {
                label: t('market.collections'),
                href: embedUrl('/marketplace/collections', search),
              },
              { label: data.display_name },
            ]}
          />

          <header
            className={`relative flex overflow-hidden rounded-2xl bg-ink ${
              isEmbed ? 'min-h-48' : 'min-h-72 sm:min-h-96'
            }`}
          >
            {data.img && (
              <Image
                src={shownPhoto(data.img)}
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
              className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,10,10,0.9),rgba(10,10,10,0.7)_55%,rgba(10,10,10,0.45))]"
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
                  {hasItems ? (
                    <Say id="discover.counts.items" values={{ count: items.length }} />
                  ) : (
                    <Say id="discover.collections.empty" />
                  )}
                </span>
                {data.news && (
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-medium text-white">
                    <Say id="discover.collections.updated" />
                  </span>
                )}
                {data.news_link && (
                  <Link
                    href={data.news_link}
                    className="font-medium text-white underline underline-offset-4 hover:text-white/80"
                  >
                    <Say id="discover.collections.announcement" />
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
              <T
                id="market.collection.expand"
                values={{
                  github: (
                    <a
                      href="https://github.com/mue/marketplace"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-brand-ink underline-offset-4 hover:underline"
                    >
                      {t('market.collection.github')}
                    </a>
                  ),
                }}
              />
            </span>
          </p>
        )}
      </div>
    </SavedProvider>
  );
}

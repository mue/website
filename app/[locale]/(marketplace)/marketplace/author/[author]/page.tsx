import { CategoriesOf, Say } from '@/app/lib/words/Say';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Info } from 'lucide-react';

import { MarketplaceBreadcrumb } from '@/app/[locale]/(marketplace)/marketplace/_components/MarketplaceBreadcrumb';
import { BreadcrumbTracker } from '@/app/[locale]/(marketplace)/marketplace/_components/BreadcrumbTracker';
import { MarketplaceHeader } from '@/app/[locale]/(marketplace)/marketplace/_components/MarketplaceHeader';
import { PackGrid } from '@/app/[locale]/(marketplace)/marketplace/_components/PackGrid';

import {
  getMarketplaceItems,
  getInitials,
  slugifyAuthor,
  deslugifyAuthor,
} from '@/app/lib/marketplace';
import { SavedProvider } from '@/app/lib/saved-context';
import { embedUrl, isEmbedded, showsWidgets, type EmbedSearch } from '@/app/lib/embed';
import { OG_DEFAULTS, SITE_URL } from '@/app/lib/constants/site';
import { localizedMetadata } from '@/app/lib/i18n/metadata';
import { getI18n } from '@/app/lib/i18n/server';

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
  const { items, authorName: author } = await load(resolved);
  const names = items.map((item) => item.display_name);
  const path = `/marketplace/author/${encodeURIComponent(resolved.author.toLowerCase())}`;

  return localizedMetadata(path, (t) => {
    const description =
      names.length === 1
        ? t('market.author.one', { name: names[0]!, author })
        : t('market.author.many', {
            count: names.length,
            author,
            names: names.slice(0, 3).join(', '),
          });

    return {
      title: t('market.author.title', { author }),
      description,
      openGraph: {
        ...OG_DEFAULTS,
        title: t('market.author.share_title', { author }),
        description,
        url: `${SITE_URL}${path}`,
      },
    };
  });
}

export default async function AuthorPage({ params, searchParams }: PageProps) {
  const search = await searchParams;
  const { items, authorName } = await load(await params, showsWidgets(search));
  const isEmbed = isEmbedded(search);
  const { t } = await getI18n();

  return (
    <SavedProvider>
      <div
        className={`animate-page-in mx-auto flex min-h-screen w-full max-w-7xl flex-col ${
          isEmbed ? 'gap-6 px-4 py-6' : 'gap-12 px-6 pt-4 pb-24 sm:pt-8 lg:px-8'
        }`}
      >
        <div className="flex flex-col gap-8">
          {!isEmbed && <MarketplaceBreadcrumb type="author" authorName={authorName} />}
          <BreadcrumbTracker
            breadcrumbs={[
              { label: t('market.name'), href: '/marketplace' },
              { label: t('market.authors'), href: embedUrl('/marketplace/authors', search) },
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
                <Say id="discover.counts.items" values={{ count: items.length }} /> ·{' '}
                <CategoriesOf types={items.map(({ type }) => type)} separator=", " />
              </span>
            }
          />

          <p className="flex w-fit max-w-full items-start gap-2.5 rounded-xl bg-muted px-4 py-3 text-sm text-muted-foreground">
            <Info aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              <Say id="discover.authors.note" />
            </span>
          </p>
        </div>

        <PackGrid items={items} hideAuthor />
      </div>
    </SavedProvider>
  );
}

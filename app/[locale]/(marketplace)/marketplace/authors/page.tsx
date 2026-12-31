import { CategoriesOf, Say } from '@/app/lib/words/Say';
import { nudgeStyles } from '@mue/ui/motion-styles';
import { cn } from '@/app/lib/utils';
import Link from '@/app/components/Link';
import { ArrowRight } from 'lucide-react';

import { MarketplaceBreadcrumb } from '@/app/[locale]/(marketplace)/marketplace/_components/MarketplaceBreadcrumb';
import { BreadcrumbTracker } from '@/app/[locale]/(marketplace)/marketplace/_components/BreadcrumbTracker';
import { MarketplaceHeader } from '@/app/[locale]/(marketplace)/marketplace/_components/MarketplaceHeader';

import { getInitials, getMarketplaceItems, slugifyAuthor } from '@/app/lib/marketplace';
import { embedUrl, isEmbedded, showsWidgets, type EmbedSearch } from '@/app/lib/embed';
import { OG_DEFAULTS, SITE_URL } from '@/app/lib/constants/site';
import { localizedMetadata } from '@/app/lib/i18n/metadata';
import { getI18n } from '@/app/lib/i18n/server';

export const dynamic = 'force-dynamic';

type PageProps = {
  searchParams: Promise<EmbedSearch>;
};

async function load(withWidgets: boolean) {
  const allItems = await getMarketplaceItems();
  const items = allItems.filter((item) => withWidgets || item.type !== 'widgets');

  const authorMap = new Map<string, { items: typeof items; types: Set<string> }>();
  items.forEach((item) => {
    if (!item.author) return;
    if (!authorMap.has(item.author)) {
      authorMap.set(item.author, { items: [], types: new Set() });
    }

    const authorData = authorMap.get(item.author)!;
    authorData.items.push(item);
    authorData.types.add(item.type);
  });

  const sortedAuthors = Array.from(authorMap.entries())
    .map(([name, data]) => ({
      name,
      slug: slugifyAuthor(name),
      itemCount: data.items.length,
      contentTypes: Array.from(data.types),
    }))
    .sort((a, b) => {
      if (b.itemCount !== a.itemCount) return b.itemCount - a.itemCount;
      return a.name.localeCompare(b.name);
    });

  return { sortedAuthors };
}

export function generateMetadata() {
  return localizedMetadata('/marketplace/authors', (t) => ({
    title: t('market.authors_page.title'),
    description: t('market.authors_page.description'),
    openGraph: {
      ...OG_DEFAULTS,
      title: t('market.authors_page.share_title'),
      description: t('market.authors_page.description'),
      url: `${SITE_URL}/marketplace/authors`,
    },
  }));
}

export default async function AuthorsPage({ searchParams }: PageProps) {
  const search = await searchParams;
  const { sortedAuthors } = await load(showsWidgets(search));
  const isEmbed = isEmbedded(search);
  const { t } = await getI18n();

  return (
    <div
      className={`animate-page-in mx-auto flex min-h-screen w-full max-w-7xl flex-col ${
        isEmbed ? 'gap-6 px-4 py-6' : 'gap-12 px-6 pt-4 pb-24 sm:pt-8 lg:px-8'
      }`}
    >
      <div className="flex flex-col gap-8">
        {!isEmbed && <MarketplaceBreadcrumb type="authors" />}
        <BreadcrumbTracker
          breadcrumbs={[
            { label: t('market.name'), href: '/marketplace' },
            { label: t('market.authors') },
          ]}
        />

        <MarketplaceHeader
          compact={isEmbed}
          title={<Say id="discover.authors.title" />}
          description={
            <Say id="discover.authors.description" values={{ count: sortedAuthors.length }} />
          }
        />
      </div>

      <ul role="list" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {sortedAuthors.map((author) => (
          <li key={author.slug}>
            <Link
              href={embedUrl(`/marketplace/author/${encodeURIComponent(author.slug)}`, search)}
              className="group flex h-full flex-col rounded-xl bg-card p-5 ring-1 ring-border transition-[box-shadow,translate] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] outline-none hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-18px_rgba(0,0,0,0.45)] hover:ring-foreground/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <span className="flex items-center gap-4">
                <span
                  aria-hidden
                  className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-ink text-base font-bold text-white dark:bg-muted"
                >
                  {getInitials(author.name)}
                </span>

                <span className="min-w-0">
                  <span className="block truncate text-base font-bold text-foreground transition-colors group-hover:text-brand-ink">
                    {author.name}
                  </span>
                  <span className="block text-sm text-muted-foreground tabular">
                    <Say id="discover.counts.items" values={{ count: author.itemCount }} />
                  </span>
                </span>
              </span>

              <span className="mt-auto flex items-end justify-between gap-3 pt-5">
                <span className="flex flex-wrap gap-1.5">
                  {author.contentTypes.map((type) => (
                    <span
                      key={type}
                      className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground"
                    >
                      <CategoriesOf types={[type]} separator="" />
                    </span>
                  ))}
                </span>
                <ArrowRight
                  aria-hidden
                  className={cn(
                    'h-4 w-4 shrink-0 text-muted-foreground group-hover:text-brand-ink',
                    nudgeStyles.forward,
                  )}
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

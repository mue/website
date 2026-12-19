import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { ArrowRight } from 'lucide-react';
import Loading from './loading';

import { MarketplaceBreadcrumb } from '@/app/(marketplace)/marketplace/_components/MarketplaceBreadcrumb';
import { BreadcrumbTracker } from '@/app/(marketplace)/marketplace/_components/BreadcrumbTracker';
import { MarketplaceHeader } from '@/app/(marketplace)/marketplace/_components/MarketplaceHeader';

import {
  getInitials,
  getMarketplaceTypeLabel,
  slugifyAuthor,
} from '@/app/lib/marketplace';
import { getMarketplaceItems } from '@/app/server/api/marketplace';
import { OG_DEFAULTS, SITE_URL } from '@/app/lib/constants/site';

type PageProps = {
  searchParams: Promise<{ embed?: string; preview?: string }>;
};

async function load() {
  const items = await getMarketplaceItems();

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

export const metadata: Metadata = {
  alternates: { canonical: '/marketplace/authors' },
  title: 'Authors – Marketplace | Mue',
  description: 'Browse all authors in the Mue marketplace.',
  openGraph: {
    ...OG_DEFAULTS,
    title: 'Authors – Marketplace',
    description: 'Browse all authors in the Mue marketplace.',
    url: `${SITE_URL}/marketplace/authors`,
  },
};
async function AuthorsContent({ searchParams }: PageProps) {
  const loaderData = await load();
  const { sortedAuthors } = loaderData;
  const { embed, preview } = await searchParams;
  const isEmbed = embed === 'true';
  const embedQuery = isEmbed
    ? preview === 'true'
      ? '?embed=true&preview=true'
      : '?embed=true'
    : '';

  return (
    <div
      className={`animate-page-in mx-auto flex min-h-screen w-full max-w-7xl flex-col ${
        isEmbed ? 'gap-6 px-4 py-6' : 'gap-12 px-6 pt-4 pb-24 sm:pt-8 lg:px-8'
      }`}
    >
      <div className="flex flex-col gap-8">
        {!isEmbed && <MarketplaceBreadcrumb type="authors" />}
        <BreadcrumbTracker
          breadcrumbs={[{ label: 'Marketplace', href: '/marketplace' }, { label: 'Authors' }]}
        />

        <MarketplaceHeader
          compact={isEmbed}
          title="All Authors"
          description={
            <>
              Browse {sortedAuthors.length} talented creator
              {sortedAuthors.length !== 1 ? 's' : ''} in the marketplace.
            </>
          }
        />
      </div>

      <ul role="list" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {sortedAuthors.map((author) => (
          <li key={author.slug}>
            <Link
              href={`/marketplace/author/${encodeURIComponent(author.slug)}${embedQuery}` as any}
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
                    {author.itemCount} {author.itemCount === 1 ? 'item' : 'items'}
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
                      {getMarketplaceTypeLabel(type)}
                    </span>
                  ))}
                </span>
                <ArrowRight
                  aria-hidden
                  className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-brand-ink"
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function AuthorsPage({ searchParams }: PageProps) {
  return (
    <Suspense fallback={<Loading />}>
      <AuthorsContent searchParams={searchParams} />
    </Suspense>
  );
}

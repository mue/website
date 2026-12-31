import type { Metadata } from 'next';

import { BreadcrumbTracker } from '@/app/[locale]/(marketplace)/marketplace/_components/BreadcrumbTracker';
import { MarketplaceBreadcrumb } from '@/app/[locale]/(marketplace)/marketplace/_components/MarketplaceBreadcrumb';
import { MarketplaceHeader } from '@/app/[locale]/(marketplace)/marketplace/_components/MarketplaceHeader';
import { ThemeGrid } from '@/app/[locale]/(marketplace)/marketplace/_components/ThemeGrid';
import { BreadcrumbJsonLd } from '@/app/components/JsonLd';
import { OG_DEFAULTS, SITE_URL } from '@/app/lib/constants/site';
import { markdownAlternate } from '@/app/lib/markdown';
import { isEmbedded, type EmbedSearch } from '@/app/lib/embed';
import { getMarketplaceThemes } from '@/app/lib/marketplace';

export const dynamic = 'force-dynamic';

const title = 'New tab themes';
const description =
  'Free colour themes for the Mue new tab page, dark and light. Pick one and its settings, menus and widgets change to match.';
const url = `${SITE_URL}/marketplace/themes`;

export const metadata: Metadata = {
  title: `${title} | Mue`,
  description,
  alternates: { canonical: url, ...markdownAlternate('/marketplace/themes') },
  openGraph: { ...OG_DEFAULTS, title, description, url },
};

export default async function ThemesPage({ searchParams }: { searchParams: Promise<EmbedSearch> }) {
  const isEmbed = isEmbedded(await searchParams);
  const themes = await getMarketplaceThemes().catch(() => []);

  return (
    <div
      className={`animate-page-in mx-auto flex min-h-screen w-full max-w-7xl flex-col ${
        isEmbed ? 'gap-6 px-4 py-6' : 'gap-10 px-6 pt-4 pb-24 sm:pt-8 lg:px-8'
      }`}
    >
      <BreadcrumbJsonLd
        items={[
          { position: 1, name: 'Home', item: `${SITE_URL}/` },
          { position: 2, name: 'Marketplace', item: `${SITE_URL}/marketplace` },
          { position: 3, name: 'Themes', item: url },
        ]}
      />
      <BreadcrumbTracker
        breadcrumbs={[{ label: 'Marketplace', href: '/marketplace' }, { label: 'Themes' }]}
      />

      {!isEmbed && (
        <div className="flex flex-col gap-8">
          <MarketplaceBreadcrumb type="category" categoryType="themes" />
          <MarketplaceHeader
            title={title}
            description="Colours for the whole of Mue. To use one, open Discover in Mue and choose Themes."
          />
        </div>
      )}

      <ThemeGrid themes={themes} />
    </div>
  );
}

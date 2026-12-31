import { BreadcrumbTracker } from '@/app/[locale]/(marketplace)/marketplace/_components/BreadcrumbTracker';
import { MarketplaceBreadcrumb } from '@/app/[locale]/(marketplace)/marketplace/_components/MarketplaceBreadcrumb';
import { MarketplaceHeader } from '@/app/[locale]/(marketplace)/marketplace/_components/MarketplaceHeader';
import { ThemeGrid } from '@/app/[locale]/(marketplace)/marketplace/_components/ThemeGrid';
import { BreadcrumbJsonLd } from '@/app/components/JsonLd';
import { OG_DEFAULTS, SITE_URL } from '@/app/lib/constants/site';
import { markdownAlternate } from '@/app/lib/markdown';
import { isEmbedded, type EmbedSearch } from '@/app/lib/embed';
import { getMarketplaceThemes } from '@/app/lib/marketplace';
import { localizedMetadata } from '@/app/lib/i18n/metadata';
import { getI18n } from '@/app/lib/i18n/server';

export const dynamic = 'force-dynamic';

const url = `${SITE_URL}/marketplace/themes`;

export function generateMetadata() {
  return localizedMetadata('/marketplace/themes', (t) => {
    const title = t('market.themes.title');
    const description = t('market.themes.description');

    return {
      title: t('market.themes.page', { title }),
      description,
      alternates: markdownAlternate('/marketplace/themes'),
      openGraph: { ...OG_DEFAULTS, title, description, url },
    };
  });
}

export default async function ThemesPage({ searchParams }: { searchParams: Promise<EmbedSearch> }) {
  const isEmbed = isEmbedded(await searchParams);
  const themes = await getMarketplaceThemes().catch(() => []);
  const { t, href } = await getI18n();

  return (
    <div
      className={`animate-page-in mx-auto flex min-h-screen w-full max-w-7xl flex-col ${
        isEmbed ? 'gap-6 px-4 py-6' : 'gap-10 px-6 pt-4 pb-24 sm:pt-8 lg:px-8'
      }`}
    >
      <BreadcrumbJsonLd
        items={[
          { position: 1, name: t('market.home'), item: `${SITE_URL}${href('/')}` },
          { position: 2, name: t('market.name'), item: `${SITE_URL}${href('/marketplace')}` },
          {
            position: 3,
            name: t('market.themes.crumb'),
            item: `${SITE_URL}${href('/marketplace/themes')}`,
          },
        ]}
      />
      <BreadcrumbTracker
        breadcrumbs={[
          { label: t('market.name'), href: '/marketplace' },
          { label: t('market.themes.crumb') },
        ]}
      />

      {!isEmbed && (
        <div className="flex flex-col gap-8">
          <MarketplaceBreadcrumb type="category" categoryType="themes" />
          <MarketplaceHeader
            title={t('market.themes.title')}
            description={t('market.themes.heading')}
          />
        </div>
      )}

      <ThemeGrid themes={themes} />
    </div>
  );
}

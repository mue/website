import type { Metadata } from 'next';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import Loading from './loading';

import { MarketplaceBreadcrumb } from '@/app/(marketplace)/marketplace/_components/MarketplaceBreadcrumb';
import { BreadcrumbTracker } from '@/app/(marketplace)/marketplace/_components/BreadcrumbTracker';
import { PackGrid } from '@/app/(marketplace)/marketplace/_components/PackGrid';
import { GitHubIcon } from '@/app/components/BrandIcons';
import { ItemLead } from '@/app/(marketplace)/marketplace/_components/ItemLead';
import { ItemContents } from '@/app/(marketplace)/marketplace/_components/ItemContents';
import { ProductJsonLd, BreadcrumbJsonLd } from '@/app/components/JsonLd';

import { getMarketplaceItem, getMarketplaceItems } from '@/app/server/api/marketplace';
import { FavoritesProvider } from '@/app/lib/favorites-context';
import { OG_DEFAULTS, SITE_URL } from '@/app/lib/constants/site';
import { getPresetSettingGroups } from '@/app/lib/preset-settings';

const PROVIDER_NAMES: Record<string, string> = {
  mue: 'MUE',
  unsplash: 'Unsplash',
  pexels: 'Pexels',
  pixabay: 'Pixabay',
  flickr: 'Flickr',
};

function hashString(str: string) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

type PageProps = {
  params: Promise<{ category: string; id: string }>;
  searchParams: Promise<{ embed?: string; preview?: string }>;
};

async function load(params: { category: string; id: string }) {
  const { category, id } = params;

  let data;
  try {
    data = await getMarketplaceItem(category as 'packs' | 'presets', id);
  } catch {
    notFound();
  }

  const collectionNames = data.in_collections?.map((c) => (typeof c === 'string' ? c : c.name));

  const allItems = await getMarketplaceItems();
  const relatedItems = allItems
    .filter((item) => {
      if (item.name === data.name) return false;
      if (data.author && item.author?.toLowerCase() === data.author.toLowerCase()) return true;
      if (collectionNames && collectionNames.length > 0) {
        return item.in_collections.some((col) => collectionNames.includes(col));
      }
      return false;
    })
    .sort((a, b) => hashString(`${data.name}:${a.name}`) - hashString(`${data.name}:${b.name}`))
    .slice(0, 4);

  return { data, relatedItems, category, id };
}

export async function generateMetadata({ params }: Pick<PageProps, 'params'>): Promise<Metadata> {
  const { data, category, id } = await load(await params);
  const description =
    data.description ?? `Learn more about ${data.display_name} on the Mue marketplace.`;
  const url = `${SITE_URL}/marketplace/${encodeURIComponent(category)}/${encodeURIComponent(id)}`;
  return {
    title: `${data.display_name} – Marketplace | Mue`,
    description,
    alternates: { canonical: url },
    openGraph: {
      ...OG_DEFAULTS,
      title: `${data.display_name} – Marketplace`,
      description,
      url,
    },
  };
}
async function MarketplaceItemContent({ params, searchParams }: PageProps) {
  const loaderData = await load(await params);
  const { data, relatedItems, category, id } = loaderData;
  const { embed, preview } = await searchParams;
  const isEmbed = embed === 'true';
  const isPreview = preview === 'true';

  const buildEmbedUrl = (path: string, hasExistingParams = false) => {
    if (!isEmbed) return path;
    const sep = hasExistingParams ? '&' : '?';
    const qs = isPreview ? 'embed=true&preview=true' : 'embed=true';
    return `${path}${sep}${qs}`;
  };

  const formattedUpdatedAt = data.updated_at
    ? new Date(data.updated_at).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null;

  const formattedCreatedAt = data.created_at
    ? new Date(data.created_at).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null;

  const providerName = data.api_provider
    ? (PROVIDER_NAMES[data.api_provider] ?? data.api_provider)
    : undefined;

  const isPhotoPack = data.type === 'photo_packs' || data.type === 'photos';
  const isQuotePack = data.type === 'quote_packs' || data.type === 'quotes';
  const isPresetSettings = data.type === 'preset_settings' || data.type === 'settings';

  const presetSettings = isPresetSettings ? getPresetSettingGroups(data) : [];

  return (
    <FavoritesProvider>
      <div
        className={`animate-page-in mx-auto flex min-h-screen w-full max-w-7xl flex-col ${
          isEmbed ? 'gap-6 px-4 py-6' : 'gap-10 px-6 pt-2 pb-24 sm:pt-6 lg:px-8'
        }`}
      >
        <ProductJsonLd
          name={data.display_name}
          description={data.description}
          image={data.icon_url || data.screenshot_url}
          url={`${SITE_URL}/marketplace/${encodeURIComponent(category)}/${encodeURIComponent(id)}`}
          brand={data.author}
          category={data.type?.replace(/_/g, ' ')}
          datePublished={data.created_at}
          dateModified={data.updated_at}
        />
        <BreadcrumbJsonLd
          items={[
            { position: 1, name: 'Home', item: `${SITE_URL}/` },
            { position: 2, name: 'Marketplace', item: `${SITE_URL}/marketplace` },
            {
              position: 3,
              name: data.type?.replace(/_/g, ' ') || 'Item',
              item: `${SITE_URL}/marketplace?type=${data.type}`,
            },
            {
              position: 4,
              name: data.display_name,
              item: `${SITE_URL}/marketplace/${encodeURIComponent(category)}/${encodeURIComponent(
                id,
              )}`,
            },
          ]}
        />

        {!isEmbed && (
          <MarketplaceBreadcrumb type="item" itemType={data.type!} itemName={data.display_name} />
        )}
        <BreadcrumbTracker
          breadcrumbs={[
            { label: 'Marketplace', href: '/marketplace' },
            {
              label: data.type?.replace(/_/g, ' ') || 'Item',
              href: buildEmbedUrl(`/marketplace?type=${data.type}`, true),
            },
            { label: data.display_name },
          ]}
        />

        <ItemLead
          data={data}
          id={id}
          category={category}
          isEmbed={isEmbed}
          isPreview={isPreview}
          formattedCreatedAt={formattedCreatedAt}
          formattedUpdatedAt={formattedUpdatedAt}
          providerName={providerName}
          presetSettingCount={
            isPresetSettings
              ? presetSettings.reduce((n, group) => n + group.settings.length, 0)
              : undefined
          }
        >
          <ItemContents
            data={data}
            isPhotoPack={isPhotoPack}
            isQuotePack={isQuotePack}
            isPresetSettings={isPresetSettings}
            presetSettings={presetSettings}
            providerName={providerName}
          />
        </ItemLead>

        {relatedItems.length > 0 && (
          <section className="mt-12 rounded-3xl bg-muted p-5 sm:p-8 lg:p-10">
            <div className="mb-6 sm:mb-8">
              <h2 className="font-display text-3xl text-foreground sm:text-4xl">
                You might also like
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Similar items {data.author && `by ${data.author} or `}from the same collections
              </p>
            </div>
            <PackGrid items={relatedItems} />
          </section>
        )}

        {!isEmbed && (
          <aside className="flex flex-col gap-5 rounded-2xl p-6 ring-1 ring-border sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-ink text-white dark:bg-background dark:ring-1 dark:ring-border">
                <GitHubIcon className="h-6 w-6" />
              </span>
              <p className="text-lg font-bold text-foreground">Want to contribute?</p>
            </div>
            <a
              href="https://github.com/mue"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-foreground px-5 text-sm font-semibold text-background transition-opacity hover:opacity-90"
            >
              Visit Mue on GitHub
            </a>
          </aside>
        )}
      </div>
    </FavoritesProvider>
  );
}

export default function MarketplaceItemPage({ params, searchParams }: PageProps) {
  return (
    <Suspense fallback={<Loading />}>
      <MarketplaceItemContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}

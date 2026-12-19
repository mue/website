import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { MarketplaceBreadcrumb } from '@/components/marketplace/marketplace-breadcrumb';
import { BreadcrumbTracker } from '@/components/marketplace/breadcrumb-tracker';
import { PackGrid } from '@/components/marketplace/pack-grid';
import { GitHubIcon } from '@/components/brand-icons';
import { ItemLead } from '@/components/marketplace/item-lead';
import { ItemContents } from '@/components/marketplace/item-contents';
import { ProductJsonLd, BreadcrumbJsonLd } from '@/components/json-ld';

import { getMarketplaceItem, getMarketplaceItems } from '@/lib/marketplace';
import { FavoritesProvider } from '@/lib/favorites-context';
import { SITE_URL } from '@/lib/constants/site';

const PROVIDER_NAMES: Record<string, string> = {
  mue: 'MUE',
  unsplash: 'Unsplash',
  pexels: 'Pexels',
  pixabay: 'Pixabay',
  flickr: 'Flickr',
};

// marketplace data comes live from api.muetab.com on every request
export const dynamic = 'force-dynamic';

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
    .sort(() => Math.random() - 0.5)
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
      title: `${data.display_name} – Marketplace`,
      description,
      type: 'website',
      url,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${data.display_name} – Marketplace`,
      description,
    },
  };
}
export default async function MarketplaceItemPage({ params, searchParams }: PageProps) {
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

  const presetSettings = isPresetSettings
    ? (() => {
        const excluded = [
          'display_name',
          'name',
          'description',
          'icon_url',
          'screenshot_url',
          'type',
          'version',
          'author',
          'language',
          'photos',
          'quotes',
          'colour',
          'updated_at',
          'created_at',
          'in_collections',
        ];
        if (data.settings && typeof data.settings === 'object') {
          return Object.entries(data.settings);
        }
        return Object.entries(data).filter(([key]) => !excluded.includes(key));
      })()
    : [];

  return (
    <FavoritesProvider>
      <div
        className={`mx-auto flex min-h-screen w-full max-w-7xl flex-col ${
          isEmbed ? 'gap-6 px-4 py-6' : 'gap-10 px-6 pt-12 pb-24 lg:px-8'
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

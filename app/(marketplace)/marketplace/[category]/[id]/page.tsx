import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { MarketplaceBreadcrumb } from '@/app/(marketplace)/marketplace/_components/MarketplaceBreadcrumb';
import { BreadcrumbTracker } from '@/app/(marketplace)/marketplace/_components/BreadcrumbTracker';
import { PackGrid } from '@/app/(marketplace)/marketplace/_components/PackGrid';
import { GitHubIcon } from '@/app/components/BrandIcons';
import { buttonVariants } from '@/app/components/ui/Button';
import { ItemLead } from '@/app/(marketplace)/marketplace/_components/ItemLead';
import { ItemContents } from '@/app/(marketplace)/marketplace/_components/ItemContents';
import { MarketplaceItemJsonLd, BreadcrumbJsonLd } from '@/app/components/JsonLd';

import { SetupPicture } from '@/app/components/mue/SetupPicture';
import { WidgetShowcase } from '@/app/(marketplace)/marketplace/_components/WidgetShowcase';

import { embedUrl, isEmbedded, showsWidgets, type EmbedSearch } from '@/app/lib/embed';
import {
  describeItem,
  getItemCategory,
  getMarketplaceItem,
  getMarketplaceItems,
  getMarketplaceTypeLabel,
  getMarketplaceTypeNoun,
  getWidgetSample,
  isMissing,
  marketplaceKindPath,
  normalizeTypeForFilter,
} from '@/app/lib/marketplace';
import { FavoritesProvider } from '@/app/lib/favorites-context';
import { OG_DEFAULTS, SITE_URL } from '@/app/lib/constants/site';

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
  searchParams: Promise<EmbedSearch>;
};

async function load({ id }: { id: string }, withWidgets = true) {
  let data;
  try {
    data = await getMarketplaceItem(id);
  } catch (error) {
    if (isMissing(error)) notFound();
    throw error;
  }

  const type = normalizeTypeForFilter(data.type ?? '');
  const category = getItemCategory(type);
  if (type === 'widgets' && !withWidgets) notFound();

  const collectionNames = data.in_collections?.map((c) => (typeof c === 'string' ? c : c.name));

  const [allItems, sample] = await Promise.all([
    getMarketplaceItems(),
    data.recipe?.data ? getWidgetSample(data.name) : null,
  ]);

  const names = Object.fromEntries(allItems.map((item) => [item.id, item.display_name]));

  const relatedItems = allItems
    .filter((item) => {
      if (item.id === data.id) return false;
      if (item.type === 'widgets' && !withWidgets) return false;
      if (type === 'widgets') return item.type === 'widgets';
      if (data.author && item.author?.toLowerCase() === data.author.toLowerCase()) return true;
      if (collectionNames && collectionNames.length > 0) {
        return item.in_collections.some((col) => collectionNames.includes(col));
      }
      return false;
    })
    .sort(() => Math.random() - 0.5)
    .slice(0, 4);

  return { data, type, relatedItems, category, id, sample, names };
}

export async function generateMetadata({ params }: Pick<PageProps, 'params'>): Promise<Metadata> {
  const { data, type, category, id } = await load(await params);
  const title = `${data.display_name} – ${getMarketplaceTypeNoun(type)} for your new tab`;
  const description = describeItem(data, type);
  const url = `${SITE_URL}/marketplace/${encodeURIComponent(category)}/${encodeURIComponent(id)}`;
  return {
    title: `${title} | Mue`,
    description,
    alternates: { canonical: url },
    openGraph: {
      ...OG_DEFAULTS,
      title,
      description,
      url,
    },
  };
}
export default async function MarketplaceItemPage({ params, searchParams }: PageProps) {
  const search = await searchParams;
  const isEmbed = isEmbedded(search);
  const { data, type, relatedItems, category, id, sample, names } = await load(
    await params,
    showsWidgets(search),
  );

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
  const setup = data.setup ?? (data.items && { v: 1, widgets: data.items });
  const label = getMarketplaceTypeLabel(type);

  const cover = data.recipe ? (
    <WidgetShowcase
      recipe={data.recipe}
      sample={sample}
      openedAt={Date.now()}
      name={data.display_name}
    />
  ) : setup ? (
    <SetupPicture
      setup={setup}
      label={
        setup.widgets?.length
          ? `Where everything goes in ${data.display_name}`
          : `How a page looks with ${data.display_name}`
      }
      className="overflow-hidden rounded-2xl ring-1 ring-border"
      eager
    />
  ) : undefined;

  return (
    <FavoritesProvider>
      <div
        className={`animate-page-in mx-auto flex min-h-screen w-full max-w-7xl flex-col ${
          isEmbed ? 'gap-6 px-4 py-6' : 'gap-10 px-6 pt-2 pb-24 sm:pt-6 lg:px-8'
        }`}
      >
        <MarketplaceItemJsonLd
          name={data.display_name}
          description={describeItem(data, type)}
          image={data.icon_url || data.screenshot_url}
          url={`${SITE_URL}/marketplace/${encodeURIComponent(category)}/${encodeURIComponent(id)}`}
          author={data.author}
          genre={getMarketplaceTypeNoun(type)}
          keywords={data.keywords}
          datePublished={data.created_at}
          dateModified={data.updated_at}
        />
        <BreadcrumbJsonLd
          items={[
            { position: 1, name: 'Home', item: `${SITE_URL}/` },
            { position: 2, name: 'Marketplace', item: `${SITE_URL}/marketplace` },
            {
              position: 3,
              name: label,
              item: `${SITE_URL}${marketplaceKindPath(type)}`,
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
              label,
              href: embedUrl(`/marketplace?type=${type}`, search),
            },
            { label: data.display_name },
          ]}
        />

        <ItemLead
          data={data}
          id={id}
          category={category}
          search={search}
          formattedCreatedAt={formattedCreatedAt}
          formattedUpdatedAt={formattedUpdatedAt}
          providerName={providerName}
          cover={cover}
        >
          <ItemContents
            data={data}
            isPhotoPack={isPhotoPack}
            isQuotePack={isQuotePack}
            names={names}
            providerName={providerName}
          />
        </ItemLead>

        {relatedItems.length > 0 && (
          <section className="mt-12 rounded-3xl bg-muted p-5 sm:p-8 lg:p-10 embed:mt-2 embed:rounded-none embed:bg-transparent embed:p-0">
            <div className="mb-6 sm:mb-8 embed:mb-3">
              <h2 className="font-display text-3xl text-foreground sm:text-4xl embed:font-sans embed:text-[17px] embed:font-semibold">
                You might also like
              </h2>
              <p className="mt-2 text-sm text-muted-foreground embed:hidden">
                {type === 'widgets'
                  ? 'More widgets for your new tab'
                  : `Similar items ${data.author ? `by ${data.author} or ` : ''}from the same collections`}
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
            <a href="https://github.com/mue" className={buttonVariants({ variant: 'outline' })}>
              Visit Mue on GitHub
            </a>
          </aside>
        )}
      </div>
    </FavoritesProvider>
  );
}

import type { WordKey } from '@/app/lib/words/english';
import { ContentsOf, DateOf, ItemName, Say, TypeOf } from '@/app/lib/words/Say';
import type React from 'react';
import Link from 'next/link';
import { Key, Wifi } from 'lucide-react';

import {
  marketplaceFilterPath,
  normalizeTypeForFilter,
  slugifyAuthor,
  type MarketplaceItemDetail,
} from '@/app/lib/marketplace';

import { embedUrl, isEmbedded, showsHeading, type EmbedSearch } from '@/app/lib/embed';

import { MUE_8_IS_OUT } from '@/app/lib/constants/site';

import { DetailRow } from './DetailRow';
import { ItemActions } from './ItemActions';
import { PackCover } from './PackCover';
import { PackSwatch } from './PackSwatch';
import { ViewTracker } from './ViewTracker';

type ItemLeadProps = {
  data: MarketplaceItemDetail;
  id: string;
  category: string;
  search: EmbedSearch;
  formattedCreatedAt: string | null;
  formattedUpdatedAt: string | null;
  cover?: React.ReactNode;
  children?: React.ReactNode;
};

function Description({ text }: { text: string }) {
  const paragraphs = text.split(/\\n|\n/).filter((line) => line.trim());

  return (
    <div className="space-y-3 text-pretty text-base leading-relaxed embed:text-[15px] text-muted-foreground">
      {paragraphs.map((line, i) => (
        <p key={i}>
          {line.split(/(https?:\/\/[^\s]+)/g).map((part, j) =>
            /^https?:\/\//.test(part) ? (
              <a
                key={j}
                href={part}
                target="_blank"
                rel="noopener noreferrer"
                className="break-all text-brand-ink underline decoration-brand/40 underline-offset-4 hover:decoration-brand"
              >
                {part}
              </a>
            ) : (
              part
            ),
          )}
        </p>
      ))}
    </div>
  );
}

export function ItemLead({
  data,
  id,
  category,
  search,
  formattedCreatedAt,
  formattedUpdatedAt,
  cover,
  children,
}: ItemLeadProps) {
  const isEmbed = isEmbedded(search);
  const headed = showsHeading(search);
  const type = normalizeTypeForFilter(data.type ?? '');

  const count =
    data.photos?.length ?? data.quotes?.length ?? (data.item_count as number | undefined);

  const counted =
    count !== undefined && !data.items
      ? { type, item_count: count, api_enabled: data.api_enabled }
      : null;

  const language = data.language
    ? (() => {
        try {
          return new Intl.DisplayNames([data.language], { type: 'language' }).of(data.language);
        } catch {
          return data.language.toUpperCase();
        }
      })()
    : null;

  const hasContents =
    counted !== null && !counted.api_enabled && ['photo_packs', 'quote_packs'].includes(type);

  const stats: Array<[WordKey, string]> = [];
  const facts: Array<[WordKey, React.ReactNode]> = [];
  const distinct = (values: Array<string | undefined | null>) => {
    return new Set(values.filter(Boolean)).size;
  };

  const countedAbove = headed && hasContents;

  if (data.photos && data.photos.length > 0) {
    if (!countedAbove) {
      stats.push(['discover.item.details.photos', String(data.photos.length)]);
    }

    const photographers = distinct(data.photos.map((p) => p.photographer));
    if (photographers) stats.push(['discover.item.details.photographers', String(photographers)]);

    const locations = distinct(data.photos.map((p) => p.location));
    if (locations) stats.push(['discover.item.details.locations', String(locations)]);
  }

  if (data.quotes && data.quotes.length > 0) {
    if (!countedAbove) {
      stats.push(['discover.item.details.quotes', String(data.quotes.length)]);
    }

    const authors = distinct(data.quotes.map((q) => q.author));
    if (authors) stats.push(['discover.item.details.quote_authors', String(authors)]);

    stats.push([
      'discover.item.details.average_length',
      String(Math.round(data.quotes.reduce((n, q) => n + q.quote.length, 0) / data.quotes.length)),
    ]);
  }

  if (data.version) facts.push(['discover.item.details.version', data.version]);
  if (language) facts.push(['discover.item.details.language', language]);
  if (formattedCreatedAt) {
    facts.push([
      'discover.item.details.created',
      <DateOf key="created" value={data.created_at!} fallback={formattedCreatedAt} />,
    ]);
  }
  if (formattedUpdatedAt) {
    facts.push([
      'discover.item.details.updated',
      <DateOf key="updated" value={data.updated_at!} fallback={formattedUpdatedAt} />,
    ]);
  }

  const description = data.description ? <Description text={data.description} /> : null;

  const requirements = data.api_enabled && (
    <div className="mt-5 space-y-2 rounded-xl bg-muted embed:mt-0 embed:mb-5 px-4 py-3 text-sm text-muted-foreground">
      <p className="flex gap-2.5">
        <Wifi className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
        <span>
          <Say id="discover.item.needs_internet" />
        </span>
      </p>

      {data.requires_api_key && (
        <p className="flex gap-2.5">
          <Key className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          <span>
            <Say id="discover.item.needs_key" />
          </span>
        </p>
      )}
    </div>
  );

  return (
    <div className="flex flex-col gap-10 embed:gap-6">
      <header
        className={
          headed
            ? 'flex flex-col gap-4'
            : 'flex flex-col gap-6 md:flex-row md:items-center md:justify-between'
        }
      >
        <div className="flex min-w-0 items-center gap-5">
          <PackSwatch
            name={data.display_name}
            icon={data.icon}
            iconUrl={data.icon_url}
            colour={data.colour}
            className={
              headed
                ? 'h-16 w-16 text-lg'
                : isEmbed
                  ? 'h-14 w-14 text-lg'
                  : 'h-20 w-20 text-xl sm:h-24 sm:w-24'
            }
          />
          <div className="min-w-0">
            <h1
              className={
                headed
                  ? 'text-[26px] leading-tight font-semibold wrap-anywhere text-foreground'
                  : isEmbed
                    ? 'sr-only'
                    : 'font-display text-balance text-[2.25rem] text-foreground sm:text-5xl'
              }
            >
              <ItemName item={data} />
            </h1>
            <p
              className={`flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground ${headed ? 'mt-1' : 'mt-2 embed:mt-0'}`}
            >
              {data.author && (
                <>
                  <span className="first-letter:uppercase">
                    <Say
                      id="by"
                      values={{
                        author: (
                          <Link
                            href={
                              embedUrl(
                                `/marketplace/author/${slugifyAuthor(data.author)}`,
                                search,
                              ) as any
                            }
                            className="font-medium text-foreground hover:text-brand-ink hover:underline"
                          >
                            {data.author}
                          </Link>
                        ),
                      }}
                    />
                  </span>
                  <span aria-hidden className="text-muted-foreground/50">
                    ·
                  </span>
                </>
              )}
              {isEmbed ? (
                <span>
                  <TypeOf type={type} />
                </span>
              ) : (
                <Link
                  href={marketplaceFilterPath(type) as any}
                  className="hover:text-foreground hover:underline"
                >
                  <TypeOf type={type} />
                </Link>
              )}
              {hasContents && (
                <>
                  <span aria-hidden className="text-muted-foreground/50">
                    ·
                  </span>
                  <span className="tabular">
                    <ContentsOf item={counted} />
                  </span>
                </>
              )}
            </p>
          </div>
        </div>

        {headed && description && <div className="max-w-3xl">{description}</div>}

        <ItemActions
          itemId={id}
          displayName={data.display_name}
          description={data.description}
          category={category}
          itemType={data.type}
          itemData={data}
          isPreview={search.preview === 'true'}
        />
      </header>

      {!cover && (
        <div className="overflow-hidden rounded-2xl ring-1 ring-border">
          <PackCover
            name={data.display_name}
            icon={data.icon}
            iconUrl={data.icon_url}
            colour={data.colour}
            detail={data}
            className="aspect-[16/9] sm:aspect-[21/9]"
            large
          />
        </div>
      )}

      {headed && cover}

      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16 embed:gap-8 embed:md:grid-cols-[minmax(0,1fr)_15rem]">
        <div className="min-w-0 space-y-12 embed:space-y-8">
          {headed ? (
            requirements
          ) : (
            <>
              {cover}

              <section>
                <h2 className="text-2xl font-bold text-foreground embed:sr-only">Overview</h2>
                {type === 'widgets' && !isEmbed && (
                  <p className="mt-5 rounded-xl bg-muted px-4 py-3 text-sm text-muted-foreground">
                    {MUE_8_IS_OUT ? (
                      <>
                        Widgets need Mue 8. Open <strong>Discover</strong> in Mue and search for{' '}
                        {data.display_name} to add it.
                      </>
                    ) : (
                      <>Widgets need Mue 8, which isn’t out yet.</>
                    )}
                  </p>
                )}
                {type !== 'widgets' && !isEmbed && (
                  <p className="mt-5 rounded-xl bg-muted px-4 py-3 text-sm text-muted-foreground">
                    To use this,{' '}
                    <Link
                      href="/download"
                      className="font-medium text-foreground underline underline-offset-4"
                    >
                      add Mue to your browser
                    </Link>
                    , open <strong>Discover</strong> in its settings and search for{' '}
                    {data.display_name}. It’s free.
                  </p>
                )}
                {requirements}

                <div className="mt-5 max-w-3xl embed:mt-0">
                  {description ?? (
                    <p className="text-muted-foreground">
                      <Say id="discover.item.no_description" />
                    </p>
                  )}
                </div>
              </section>
            </>
          )}

          {children}
        </div>

        <aside className="lg:sticky lg:top-6">
          <h2 className="text-lg font-bold text-foreground embed:text-[15px]">
            <Say id="discover.item.details.title" />
          </h2>
          <dl className="mt-3 divide-y divide-border rounded-xl px-4 text-sm ring-1 ring-border">
            {stats.map(([label, value]) => (
              <DetailRow key={label} label={<Say id={label} />} value={value} />
            ))}

            <ViewTracker
              itemId={id}
              initialViews={data.views}
              itemType={data.type}
              itemDisplayName={data.display_name}
            />

            {facts.map(([label, value]) => (
              <DetailRow key={label} label={<Say id={label} />} value={value} />
            ))}
          </dl>

          {data.in_collections && data.in_collections.length > 0 && (
            <div className="mt-6">
              <h2 className="text-lg font-bold text-foreground embed:text-[15px]">
                <Say id="categories.collections" />
              </h2>
              <ul role="list" className="mt-3 flex flex-wrap gap-2">
                {data.in_collections.map((collection) => (
                  <li key={collection.name}>
                    <Link
                      href={
                        embedUrl(
                          `/marketplace/collection/${encodeURIComponent(collection.name)}`,
                          search,
                        ) as any
                      }
                      className="inline-flex h-8 items-center rounded-full bg-muted px-3 text-sm font-medium text-foreground transition-colors hover:bg-foreground hover:text-background"
                    >
                      {collection.display_name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

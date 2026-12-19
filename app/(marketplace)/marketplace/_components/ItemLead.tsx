import type React from 'react';
import Link from 'next/link';
import { Key, Wifi } from 'lucide-react';

import {
  describePackContents,
  getMarketplaceTypeNoun,
  normalizeTypeForFilter,
  slugifyAuthor,
  type MarketplaceItemDetail,
} from '@/app/lib/marketplace';

import { ItemActions } from './ItemActions';
import { PackCover } from './PackCover';
import { PackSwatch } from './PackSwatch';
import { ViewTracker } from './ViewTracker';

type ItemLeadProps = {
  data: MarketplaceItemDetail;
  id: string;
  category: string;
  isEmbed: boolean;
  isPreview: boolean;
  formattedCreatedAt: string | null;
  formattedUpdatedAt: string | null;
  providerName?: string;
  /** How many settings a preset applies, once saved state is left out. */
  presetSettingCount?: number;
  /** The pack's contents, set in the main column under the overview. */
  children?: React.ReactNode;
};

/** The description as written: paragraphs kept, bare URLs made into links. */
function Description({ text }: { text: string }) {
  const paragraphs = text.split(/\\n|\n/).filter((line) => line.trim());

  return (
    <div className="space-y-3 text-pretty text-base leading-relaxed text-muted-foreground">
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

function embedUrl(path: string, isEmbed: boolean, isPreview: boolean, hasExistingParams = false) {
  if (!isEmbed) return path;
  const sep = hasExistingParams ? '&' : '?';
  const qs = isPreview ? 'embed=true&preview=true' : 'embed=true';
  return `${path}${sep}${qs}`;
}

/** The pack set large: what it holds on one side, what it is and how to get it on the other. */
export function ItemLead({
  data,
  id,
  category,
  isEmbed,
  isPreview,
  formattedCreatedAt,
  formattedUpdatedAt,
  providerName,
  presetSettingCount,
  children,
}: ItemLeadProps) {
  const type = normalizeTypeForFilter(data.type ?? '');
  const count =
    data.photos?.length ??
    data.quotes?.length ??
    presetSettingCount ??
    (data.item_count as number | undefined);
  const contents =
    count !== undefined
      ? describePackContents({ type, item_count: count, api_enabled: data.api_enabled })
      : '';
  const language = data.language
    ? (() => {
        try {
          return new Intl.DisplayNames([data.language], { type: 'language' }).of(data.language);
        } catch {
          return data.language.toUpperCase();
        }
      })()
    : null;

  // counts become number tiles; the rest stays a short list
  const stats: Array<[string, string]> = [];
  const facts: Array<[string, string]> = [];
  const distinct = (values: Array<string | undefined | null>) =>
    new Set(values.filter(Boolean)).size;

  if (data.photos && data.photos.length > 0) {
    stats.push(['Photos', String(data.photos.length)]);
    const photographers = distinct(data.photos.map((p) => p.photographer));
    if (photographers) stats.push(['Photographers', String(photographers)]);
    const locations = distinct(data.photos.map((p) => p.location));
    if (locations) stats.push(['Locations', String(locations)]);
  }
  if (data.quotes && data.quotes.length > 0) {
    stats.push(['Quotes', String(data.quotes.length)]);
    const authors = distinct(data.quotes.map((q) => q.author));
    if (authors) stats.push(['Quote authors', String(authors)]);
    stats.push([
      'Avg. characters',
      String(Math.round(data.quotes.reduce((n, q) => n + q.quote.length, 0) / data.quotes.length)),
    ]);
  }
  if (presetSettingCount) stats.push(['Settings', String(presetSettingCount)]);
  if (data.version) facts.push(['Version', data.version]);
  if (language) facts.push(['Language', language]);
  if (formattedCreatedAt) facts.push(['Created', formattedCreatedAt]);
  if (formattedUpdatedAt) facts.push(['Updated', formattedUpdatedAt]);

  return (
    <div className="flex flex-col gap-10">
      {/* listing header: icon, name and maker on the left, the actions on the right */}
      <header className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex min-w-0 items-center gap-5">
          <PackSwatch
            name={data.display_name}
            iconUrl={data.icon_url}
            colour={data.colour}
            className={isEmbed ? 'h-16 w-16 text-lg' : 'h-20 w-20 text-xl sm:h-24 sm:w-24'}
          />
          <div className="min-w-0">
            <h1
              className={`font-display text-balance text-foreground ${
                isEmbed ? 'text-3xl' : 'text-[2.25rem] sm:text-5xl'
              }`}
            >
              {data.display_name}
            </h1>
            <p className="mt-2 flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
              {data.author && (
                <>
                  <Link
                    href={
                      embedUrl(
                        `/marketplace/author/${slugifyAuthor(data.author)}`,
                        isEmbed,
                        isPreview,
                      ) as any
                    }
                    className="font-medium text-foreground hover:text-brand-ink hover:underline"
                  >
                    {data.author}
                  </Link>
                  <span aria-hidden className="text-muted-foreground/50">
                    ·
                  </span>
                </>
              )}
              {isEmbed ? (
                <span>{getMarketplaceTypeNoun(type)}</span>
              ) : (
                <Link
                  href={`/marketplace?type=${type}` as any}
                  className="hover:text-foreground hover:underline"
                >
                  {getMarketplaceTypeNoun(type)}
                </Link>
              )}
              {contents && (
                <>
                  <span aria-hidden className="text-muted-foreground/50">
                    ·
                  </span>
                  <span className="tabular">{contents}</span>
                </>
              )}
            </p>
          </div>
        </div>

        <ItemActions
          itemId={id}
          displayName={data.display_name}
          description={data.description}
          category={category}
          itemType={data.type}
          itemData={data}
          isPreview={isPreview}
        />
      </header>

      <div className="overflow-hidden rounded-2xl ring-1 ring-border">
        <PackCover
          name={data.display_name}
          iconUrl={data.icon_url}
          colour={data.colour}
          detail={data}
          // a preset is judged by the new tab it gives you, so its screenshot is the cover
          screenshotUrl={presetSettingCount !== undefined ? data.screenshot_url : undefined}
          className="aspect-[16/9] sm:aspect-[21/9]"
          large
        />
      </div>

      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
        <div className="min-w-0 space-y-12">
          <section>
            <h2 className="text-2xl font-bold text-foreground">Overview</h2>
            {data.api_enabled && (
              <div className="mt-5 space-y-2 rounded-xl bg-muted px-4 py-3 text-sm text-muted-foreground">
                <p className="flex gap-2.5">
                  <Wifi className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  <span>
                    This pack dynamically fetches fresh photos from {providerName ?? 'its provider'}{' '}
                    API. An internet connection is required. Photos are cached for offline use.
                  </span>
                </p>
                {data.requires_api_key && (
                  <p className="flex gap-2.5">
                    <Key className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                    <span>Requires API key configuration after installation.</span>
                  </p>
                )}
              </div>
            )}
            <div className="mt-5 max-w-3xl">
              {data.description ? (
                <Description text={data.description} />
              ) : (
                <p className="text-muted-foreground">No description available for this item.</p>
              )}
            </div>
          </section>

          {children}
        </div>

        <aside className="lg:sticky lg:top-6">
          <h2 className="text-lg font-bold text-foreground">Details</h2>
          <dl className="mt-4 grid grid-cols-2 gap-2">
            {stats.map(([label, value]) => (
              <div key={label} className="flex flex-col-reverse rounded-xl bg-muted px-4 py-3">
                <dt className="plate-caption">{label}</dt>
                <dd className="text-xl font-bold text-foreground tabular">{value}</dd>
              </div>
            ))}
            <ViewTracker
              itemId={id}
              initialViews={data.views}
              itemType={data.type}
              itemDisplayName={data.display_name}
            />
          </dl>

          {facts.length > 0 && (
            <dl className="mt-4 space-y-2.5 rounded-xl px-1 text-sm">
              {facts.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="text-right font-medium text-foreground tabular">{value}</dd>
                </div>
              ))}
            </dl>
          )}

          {data.in_collections && data.in_collections.length > 0 && (
            <div className="mt-8">
              <h2 className="text-lg font-bold text-foreground">Collections</h2>
              <ul role="list" className="mt-4 flex flex-wrap gap-2">
                {data.in_collections.map((collection) => (
                  <li key={collection.name}>
                    <Link
                      href={
                        embedUrl(
                          `/marketplace/collection/${encodeURIComponent(collection.name)}`,
                          isEmbed,
                          isPreview,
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

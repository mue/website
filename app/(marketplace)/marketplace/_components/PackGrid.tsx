'use client';

import { useState, type ReactNode } from 'react';
import { FadeImage } from '@/app/components/ui/FadeImage';

import Link from 'next/link';
import { Heart } from 'lucide-react';

import { cn } from '@/app/lib/utils';
import {
  getInitials,
  describePackContents,
  getItemCategory,
  getMarketplaceTypeNoun,
  slugifyAuthor,
  type MarketplaceItemSummary,
} from '@/app/lib/marketplace';
import { useEmbed } from '@/app/lib/embed-context';
import { useFavoritesContext } from '@/app/lib/favorites-context';

type PackGridProps = {
  items: MarketplaceItemSummary[];
  /** Hide the author line, e.g. on an author's own page. */
  hideAuthor?: boolean;
  /** Rendered in place of the grid when `items` is empty. */
  empty?: ReactNode;
  className?: string;
};

/** Packs as cards: the pack's colour owns the cover, its icon is the subject. */
export function PackGrid({ items, hideAuthor = false, empty, className }: PackGridProps) {
  const { isEmbed } = useEmbed();

  if (items.length === 0 && empty) return <>{empty}</>;

  return (
    <ul
      role="list"
      className={cn(
        'grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3',
        isEmbed ? 'lg:grid-cols-4' : 'lg:grid-cols-4 lg:gap-5',
        className,
      )}
    >
      {items.map((item) => (
        <li key={item.id}>
          <PackCard item={item} hideAuthor={hideAuthor} />
        </li>
      ))}
    </ul>
  );
}

function PackCard({ item, hideAuthor }: { item: MarketplaceItemSummary; hideAuthor: boolean }) {
  const { buildEmbedUrl } = useEmbed();
  const { toggleFavorite, isFavorite } = useFavoritesContext();
  const favourite = isFavorite(item.type, item.name);
  const href = buildEmbedUrl(
    `/marketplace/${getItemCategory(item.type)}/${encodeURIComponent(item.id)}`,
  );

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl bg-card ring-1 ring-border transition-[box-shadow,translate] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-18px_rgba(0,0,0,0.45)] hover:ring-foreground/25">
      <div
        className={cn('relative grid aspect-[4/3] place-items-center', !item.colour && 'bg-muted')}
        style={
          item.colour
            ? {
                backgroundColor: item.colour,
                backgroundImage:
                  'linear-gradient(to bottom, rgba(255,255,255,0.08), rgba(0,0,0,0.12))',
              }
            : undefined
        }
      >
        <PackIcon name={item.display_name} iconUrl={item.icon_url} />

        <button
          type="button"
          onClick={() => toggleFavorite(item.type, item.name)}
          aria-pressed={favourite}
          aria-label={
            favourite
              ? `Remove ${item.display_name} from favourites`
              : `Add ${item.display_name} to favourites`
          }
          className={cn(
            'absolute top-2.5 right-2.5 z-10 grid h-9 w-9 place-items-center rounded-full bg-background/90 transition-[opacity,color] hover:text-brand-ink focus-visible:opacity-100',
            favourite
              ? 'text-brand'
              : 'text-muted-foreground md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100',
          )}
        >
          <Heart className={cn('h-4 w-4', favourite && 'fill-current')} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-2 text-[0.9375rem] leading-snug font-bold text-foreground transition-colors group-hover:text-brand-ink sm:text-base">
          <Link
            href={href as any}
            className="outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ring"
          >
            {item.display_name}
          </Link>
        </h3>

        {!hideAuthor && item.author && (
          <p className="mt-1 truncate text-sm text-muted-foreground">
            by{' '}
            <Link
              href={buildEmbedUrl(`/marketplace/author/${slugifyAuthor(item.author)}`) as any}
              className="relative z-10 hover:text-foreground hover:underline"
            >
              {item.author}
            </Link>
          </p>
        )}

        <p className="plate-caption mt-auto truncate pt-3 tabular">
          {[getMarketplaceTypeNoun(item.type), describePackContents(item)]
            .filter(Boolean)
            .join(' · ')}
        </p>
      </div>
    </article>
  );
}

/** The pack's icon set straight on its colour; packs without one get their initials. */
function PackIcon({ name, iconUrl }: { name: string; iconUrl?: string }) {
  const [failed, setFailed] = useState(false);
  const tile =
    'h-16 w-16 rounded-2xl shadow-[0_10px_28px_-10px_rgba(0,0,0,0.5)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 sm:h-20 sm:w-20';

  if (iconUrl && !failed) {
    return (
      <FadeImage
        src={iconUrl}
        alt=""
        loading="lazy"
        onError={() => setFailed(true)}
        // an image that failed before hydration never fires onError, so check on mount
        ref={(img) => {
          if (img?.complete && img.naturalWidth === 0) setFailed(true);
        }}
        className={cn(tile, 'object-cover')}
        width={80}
        height={80}
        unoptimized
      />
    );
  }

  return (
    <span
      aria-hidden
      className={cn(
        tile,
        'grid place-items-center bg-background text-lg font-bold text-foreground',
      )}
    >
      {getInitials(name)}
    </span>
  );
}

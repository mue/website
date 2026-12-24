'use client';

import type { ReactNode } from 'react';

import Link, { useLinkStatus } from 'next/link';
import { createPortal } from 'react-dom';
import { PackCard as UIPackCard, packTitleStyles } from '@mue/ui/pack-card';
import { Heart } from 'lucide-react';

import { cn } from '@/app/lib/utils';
import {
  describePackContents,
  getItemCategory,
  getMarketplaceTypeNoun,
  slugifyAuthor,
  type MarketplaceItemSummary,
} from '@/app/lib/marketplace';
import { useEmbed } from '@/app/lib/embed-context';
import { useFavoritesContext } from '@/app/lib/favorites-context';

import { ItemSkeleton } from './MarketplaceLoadingSkeleton';
import { PackImage } from './PackSwatch';

type PackGridProps = {
  items: MarketplaceItemSummary[];
  hideAuthor?: boolean;
  empty?: ReactNode;
  className?: string;
};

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

/** Shows that a card was pressed while its page is on the way: its shape in Mue, a pulse on the site. */
function OpeningVeil() {
  const { pending } = useLinkStatus();
  const { isEmbed } = useEmbed();

  if (isEmbed) {
    return (
      pending &&
      createPortal(
        <div className="fixed inset-0 z-50 animate-in overflow-hidden bg-background fill-mode-both fade-in delay-100 duration-150">
          <ItemSkeleton />
        </div>,
        document.body,
      )
    );
  }

  return (
    <span
      aria-hidden
      className={cn(
        'pointer-events-none absolute inset-0 rounded-(--radius-panel) bg-background/50 opacity-0 transition-opacity duration-200',
        pending && 'animate-pulse opacity-100 delay-150',
      )}
    />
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
    <UIPackCard
      name={item.display_name}
      src={item.icon_url}
      image={PackImage}
      colour={item.colour}
      title={
        <h3 className="m-0 font-[inherit]">
          <Link href={href as any} className={packTitleStyles}>
            {item.display_name}
            <OpeningVeil />
          </Link>
        </h3>
      }
      byline={
        !hideAuthor &&
        item.author && (
          <>
            by{' '}
            <Link
              href={buildEmbedUrl(`/marketplace/author/${slugifyAuthor(item.author)}`) as any}
              className="relative z-1 hover:text-foreground hover:underline"
            >
              {item.author}
            </Link>
          </>
        )
      }
      caption={[getMarketplaceTypeNoun(item.type), describePackContents(item)]
        .filter(Boolean)
        .join(' · ')}
      action={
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
            'grid size-9 cursor-pointer place-items-center rounded-full bg-background/90 transition-[opacity,color] hover:text-brand-ink focus-visible:opacity-100',
            favourite
              ? 'text-brand'
              : 'text-muted-foreground md:opacity-0 md:group-focus-within/card:opacity-100 md:group-hover/card:opacity-100',
          )}
        >
          <Heart className={cn('h-4 w-4', favourite && 'fill-current')} />
        </button>
      }
    />
  );
}

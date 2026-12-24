'use client';

import type { ReactNode } from 'react';

import Link, { useLinkStatus } from 'next/link';
import { createPortal } from 'react-dom';
import { packActionStyles, PackCard as UIPackCard, packTitleStyles } from '@mue/ui/pack-card';
import { Check, Heart, Plus } from 'lucide-react';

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

/** Adds without opening the pack. Mue gets the rest of it, and asks first when there is something to agree to. */
function AddToLibrary({ item, library }: { item: MarketplaceItemSummary; library: Set<string> }) {
  const { sendMessage } = useEmbed();

  if (library.has(item.id) || library.has(item.name)) {
    return (
      <span
        role="img"
        aria-label="In your Library"
        className={cn(packActionStyles, 'cursor-default text-brand-ink')}
      >
        <Check className="h-4 w-4" strokeWidth={2.5} />
      </span>
    );
  }

  return (
    <button
      type="button"
      aria-label={`Add: ${item.display_name}`}
      onClick={() =>
        sendMessage('marketplace:item:install', {
          item: { id: item.id, name: item.name, display_name: item.display_name },
        })
      }
      className={cn(packActionStyles, 'group/add')}
    >
      <Plus className="h-[18px] w-[18px] transition-[rotate] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/add:rotate-90 motion-reduce:transition-none" />
    </button>
  );
}

function PackCard({ item, hideAuthor }: { item: MarketplaceItemSummary; hideAuthor: boolean }) {
  const { buildEmbedUrl, isPreview, library } = useEmbed();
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
      mark={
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
            packActionStyles,
            'focus-visible:opacity-100',
            favourite
              ? 'text-brand'
              : 'text-muted-foreground md:opacity-0 md:group-focus-within/card:opacity-100 md:group-hover/card:opacity-100',
          )}
        >
          <Heart className={cn('h-4 w-4', favourite && 'fill-current')} />
        </button>
      }
      action={library && !isPreview && <AddToLibrary item={item} library={library} />}
    />
  );
}

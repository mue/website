'use client';

import { packActionStyles } from '@mue/ui/pack-card';
import { Heart } from 'lucide-react';

import { useEmbed } from '@/app/lib/embed-context';
import { useFavoritesContext } from '@/app/lib/favorites-context';
import { cn } from '@/app/lib/utils';

type FavouriteButtonProps = { type: string; name: string; label: string };

/** The heart in the corner of a card. It waits for the pointer on the site, and always shows in Mue. */
export function FavouriteButton({ type, name, label }: FavouriteButtonProps) {
  const { library } = useEmbed();
  const { toggleFavorite, isFavorite } = useFavoritesContext();
  const favourite = isFavorite(type, name);

  return (
    <button
      type="button"
      onClick={() => toggleFavorite(type, name)}
      aria-pressed={favourite}
      aria-label={favourite ? `Remove ${label} from favourites` : `Add ${label} to favourites`}
      className={cn(
        packActionStyles,
        favourite && 'text-brand',
        !library &&
          !favourite &&
          'focus-visible:opacity-100 md:opacity-0 md:group-focus-within/card:opacity-100 md:group-hover/card:opacity-100',
      )}
    >
      <Heart className={cn('h-3.5 w-3.5', favourite && 'fill-current')} />
    </button>
  );
}

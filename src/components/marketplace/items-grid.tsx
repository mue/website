import { useState } from 'react';

import { Link } from '@tanstack/react-router';

import { cn } from '@/lib/utils';
import {
  getMarketplaceTypeLabel,
  getItemCategory,
  getInitials,
  slugifyAuthor,
  formatCollectionName,
} from '@/lib/marketplace';
import type { MarketplaceItemSummary } from '@/lib/marketplace';

import { Library as LibraryIcon, Heart } from 'lucide-react';

import { useNavigate } from '@tanstack/react-router';

import { useFavoritesContext } from '@/lib/favorites-context';
import { useEmbed } from '@/lib/embed-context';

interface ItemsGridProps {
  items: MarketplaceItemSummary[];
  collectionNameMap: Map<string, string>;
}

export default function ItemsGrid({ items, collectionNameMap }: ItemsGridProps) {
  const navigate = useNavigate();
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());

  const { toggleFavorite, isFavorite } = useFavoritesContext();
  const { isEmbed, buildEmbedUrl } = useEmbed();

  return (
    <div
      className={cn(
        'grid gap-3 grid-cols-2 sm:gap-4',
        isEmbed ? 'lg:grid-cols-4' : 'lg:grid-cols-3',
      )}
    >
      {items.map((item) => {
        const hasIcon = Boolean(item.icon_url) && !failedImages.has(item.id);
        const cover = item.colour
          ? {
              backgroundColor: item.colour,
              backgroundImage: 'linear-gradient(to bottom, rgba(255,255,255,0.1), rgba(0,0,0,0.14))',
            }
          : undefined;
        return (
          <Link
            key={item.id || `${item.type}-${item.name}`}
            to={
              buildEmbedUrl(
                `/marketplace/${getItemCategory(item.type)}/${encodeURIComponent(item.id)}`,
              ) as any
            }
            className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-md border border-border bg-card transition-[border-color,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-foreground/40"
          >
            {/* the item's own cover: its colour owns the field, its icon is the subject */}
            <div
              className={cn(
                'relative flex items-center justify-center',
                isEmbed ? 'h-24 lg:h-28' : 'h-28 lg:h-40',
                !item.colour && 'bg-muted',
              )}
              style={cover}
            >
              <div
                className={cn(
                  'relative aspect-square overflow-hidden rounded-md shadow-[0_10px_28px_-10px_rgba(0,0,0,0.45)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105',
                  isEmbed ? 'h-12 w-12 lg:h-14 lg:w-14' : 'h-14 w-14 lg:h-20 lg:w-20',
                  !hasIcon && 'bg-background',
                )}
              >
                {hasIcon ? (
                  <img
                    src={item.icon_url}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                    onError={() => setFailedImages((prev) => new Set(prev).add(item.id))}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-xl font-bold text-foreground">
                    {getInitials(item.display_name)}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  toggleFavorite(item.type, item.name);
                }}
                className="absolute top-2.5 right-2.5 z-10 cursor-pointer rounded-full bg-background/85 p-2 transition-colors hover:bg-background"
                aria-label={
                  isFavorite(item.type, item.name)
                    ? `Remove ${item.display_name} from favourites`
                    : `Add ${item.display_name} to favourites`
                }
                aria-pressed={isFavorite(item.type, item.name)}
              >
                <Heart
                  className={cn(
                    'h-4 w-4 transition-colors',
                    isFavorite(item.type, item.name)
                      ? 'fill-brand text-brand'
                      : 'text-muted-foreground hover:text-brand-ink',
                  )}
                />
              </button>
            </div>

            <div className={cn('flex flex-1 flex-col gap-3', isEmbed ? 'p-3 lg:p-4' : 'p-4 lg:p-5')}>
            <div className="space-y-1">
              <h3 className="line-clamp-2 text-[0.9375rem] leading-tight font-bold text-foreground lg:text-lg">
                {item.display_name}
              </h3>
              {item.author && (
                <p className="text-xs lg:text-sm text-muted-foreground line-clamp-1">
                  By{' '}
                  <button
                    type="button"
                    onClick={(event) => {
                      event.preventDefault();
                      event.stopPropagation();
                      if (item.author) {
                        navigate({
                          to: buildEmbedUrl(
                            `/marketplace/author/${slugifyAuthor(item.author)}`,
                          ) as any,
                        });
                      }
                    }}
                    className="hover:text-brand-ink hover:underline transition cursor-pointer"
                  >
                    {item.author}
                  </button>
                </p>
              )}
            </div>

            <div className="mt-auto hidden flex-wrap items-center gap-2 lg:flex">
              <button
                type="button"
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  navigate({ to: buildEmbedUrl(`/marketplace?type=${item.type}`, true) as any });
                }}
                className={cn(
                  'flex flex-row gap-2 rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground transition',
                  'cursor-pointer hover:bg-foreground hover:text-background',
                )}
              >
                {getMarketplaceTypeLabel(item.type)}
              </button>

              {item.in_collections.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {item.in_collections.slice(0, 3).map((collection) => (
                    <button
                      key={collection}
                      type="button"
                      onClick={(event) => {
                        event.preventDefault();
                        event.stopPropagation();
                        navigate({
                          to: buildEmbedUrl(
                            `/marketplace/collection/${encodeURIComponent(collection)}`,
                          ) as any,
                        });
                      }}
                      className={cn(
                        'flex cursor-pointer flex-row gap-2 rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground transition',
                        'hover:bg-foreground hover:text-background',
                      )}
                    >
                      <LibraryIcon className="h-4 w-4" />
                      {collectionNameMap.get(collection) ?? formatCollectionName(collection)}
                    </button>
                  ))}

                  {item.in_collections.length > 3 && (
                    <span className="text-xs text-muted-foreground">
                      +{item.in_collections.length - 3} more
                    </span>
                  )}
                </div>
              )}
            </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

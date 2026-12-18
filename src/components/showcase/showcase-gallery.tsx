import { useState } from 'react';

import { type ShowcaseItem, formatShowcaseDate } from '@/lib/showcase';
import { ShowcaseLightbox } from './showcase-lightbox';

type ShowcaseGalleryProps = {
  /** Newest first: the first setup is shown full-bleed as the featured plate. */
  items: ShowcaseItem[];
};

/** Row rhythm on wide screens: wide-narrow, one across, narrow-wide, one across. */
const SPANS = [
  'lg:col-span-7',
  'lg:col-span-5',
  'lg:col-span-12',
  'lg:col-span-5',
  'lg:col-span-7',
  'lg:col-span-12',
];

function spanFor(position: number, count: number) {
  const slot = position % SPANS.length;
  // a row opener with no partner after it takes the whole row
  const opensRow = slot === 0 || slot === 3;
  return opensRow && position === count - 1 ? 'lg:col-span-12' : SPANS[slot];
}

const plateNumber = (index: number) => String(index + 1).padStart(2, '0');

export function ShowcaseGallery({ items }: ShowcaseGalleryProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const [featured, ...rest] = items;

  if (!featured) return null;

  return (
    <>
      {/* the latest setup, edge to edge */}
      <figure>
        <button
          type="button"
          onClick={() => setSelected(0)}
          aria-label={`Open ${featured.author}'s setup`}
          className="group relative block h-[min(56.25vw,85svh)] w-full cursor-zoom-in overflow-hidden bg-ink"
        >
          <img
            src={featured.imageUrl}
            alt={`${featured.author}'s Mue setup: ${featured.description}`}
            fetchPriority="high"
            className="animate-cover-settle absolute inset-0 h-full w-full object-cover"
          />
        </button>
        <figcaption className="mx-auto flex w-full max-w-7xl flex-wrap items-baseline gap-x-4 gap-y-1 px-6 pt-4 lg:px-12">
          <span className="tabular font-semibold text-brand-ink">No. {plateNumber(0)}</span>
          <span className="font-semibold">{featured.author}</span>
          {featured.description && (
            <span className="text-muted-foreground">{featured.description}</span>
          )}
          <time dateTime={featured.createdAt} className="plate-caption ml-auto">
            Latest · {formatShowcaseDate(featured.createdAt)}
          </time>
        </figcaption>
      </figure>

      {rest.length > 0 && (
        <div className="mx-auto w-full max-w-7xl px-6 pt-24 sm:pt-32 lg:px-12">
          <h2 className="border-t-2 border-foreground pt-4 font-display text-[2rem] sm:text-4xl">
            From the community
          </h2>

          <ul className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-12">
            {rest.map((item, i) => {
              const index = i + 1;
              const span = spanFor(i, rest.length);
              return (
                <li
                  key={item.id}
                  className={span === 'lg:col-span-12' ? `${span} sm:col-span-2` : span}
                >
                  <figure>
                    <button
                      type="button"
                      onClick={() => setSelected(index)}
                      aria-label={`Open ${item.author}'s setup`}
                      className="group relative block aspect-video w-full cursor-zoom-in overflow-hidden rounded-md bg-muted"
                    >
                      <img
                        src={item.thumbnailUrl || item.imageUrl}
                        alt={`${item.author}'s Mue setup${item.description ? `: ${item.description}` : ''}`}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                      />
                    </button>
                    <figcaption className="mt-3 grid grid-cols-[auto_1fr] gap-x-4">
                      <span className="tabular font-semibold text-brand-ink">
                        {plateNumber(index)}
                      </span>
                      <span className="min-w-0">
                        <span className="font-semibold">{item.author}</span>
                        {item.description && (
                          <span className="text-muted-foreground"> · {item.description}</span>
                        )}
                        <span className="plate-caption mt-1 block">
                          {item.tags && item.tags.length > 0 && <>{item.tags.join(', ')} · </>}
                          <time dateTime={item.createdAt}>
                            {formatShowcaseDate(item.createdAt)}
                          </time>
                        </span>
                      </span>
                    </figcaption>
                  </figure>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <ShowcaseLightbox items={items} index={selected} onIndexChange={setSelected} />
    </>
  );
}

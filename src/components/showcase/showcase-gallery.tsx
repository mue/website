import { type ShowcaseItem, formatShowcaseDate } from '@/lib/showcase';

type ShowcaseGalleryProps = {
  /** The first setup is shown large as the featured one. */
  items: ShowcaseItem[];
};

const altFor = (item: ShowcaseItem) =>
  `${item.author}'s Mue setup${item.description ? `: ${item.description}` : ''}`;

export function ShowcaseGallery({ items }: ShowcaseGalleryProps) {
  const [featured, ...rest] = items;

  if (!featured) return null;

  return (
    <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
      <figure>
        <img
          src={featured.imageUrl}
          alt={altFor(featured)}
          fetchPriority="high"
          className="block h-auto w-full rounded-xl bg-muted"
        />
        <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <p>
            <span className="font-semibold">{featured.author}</span>
            {featured.description && (
              <span className="text-muted-foreground"> · {featured.description}</span>
            )}
          </p>
          <time dateTime={featured.createdAt} className="plate-caption">
            {formatShowcaseDate(featured.createdAt)}
          </time>
        </figcaption>
      </figure>

      {rest.length > 0 && (
        <section aria-labelledby="community-title" className="mt-24 sm:mt-28">
          <h2 id="community-title" className="font-display text-[2rem] sm:text-4xl">
            From the community
          </h2>

          <ul className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((item) => (
              <li key={item.id}>
                <figure>
                  <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-muted">
                    <img
                      src={item.thumbnailUrl || item.imageUrl}
                      alt={altFor(item)}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-contain"
                    />
                  </div>
                  <figcaption className="mt-3">
                    <p className="flex items-baseline justify-between gap-4">
                      <span className="truncate font-semibold">{item.author}</span>
                      <time dateTime={item.createdAt} className="plate-caption shrink-0">
                        {formatShowcaseDate(item.createdAt)}
                      </time>
                    </p>
                    {item.description && (
                      <p className="mt-0.5 text-[0.9375rem] text-muted-foreground">
                        {item.description}
                      </p>
                    )}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

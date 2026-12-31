import { FadeImage } from '@/app/components/ui/FadeImage';
import { type ShowcaseItem, formatShowcaseDate, getShowcaseItems } from '@/app/lib/showcase';
import { getI18n } from '@/app/lib/i18n/server';
import type { Translate } from '@/app/lib/i18n/translate';

const altFor = ({ author, description }: ShowcaseItem, t: Translate) =>
  description
    ? t('showcase.gallery.alt_described', { author, description })
    : t('showcase.gallery.alt', { author });

function pickFeaturedSetup() {
  const rest = getShowcaseItems();
  const [featured] = rest.splice(Math.floor(Math.random() * rest.length), 1);
  return { featured, rest };
}

export async function SetupGallery() {
  const { t, locale } = await getI18n();
  const { featured, rest } = pickFeaturedSetup();

  if (!featured) return null;

  return (
    <>
      <figure>
        <FadeImage
          src={featured.imageUrl}
          alt={altFor(featured, t)}
          fetchPriority="high"
          className="block h-auto w-full rounded-xl bg-muted"
          width={1920}
          height={1080}
          sizes="(min-width: 80rem) 80rem, 100vw"
          preload
        />
        <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <p>
            <span className="font-semibold">{featured.author}</span>
            {featured.description && (
              <span className="text-muted-foreground"> · {featured.description}</span>
            )}
          </p>
          <time dateTime={featured.createdAt} className="plate-caption">
            {formatShowcaseDate(featured.createdAt, locale)}
          </time>
        </figcaption>
      </figure>

      {rest.length > 0 && (
        <section aria-labelledby="community-title" className="mt-24 sm:mt-28">
          <h2 id="community-title" className="font-display text-[2rem] sm:text-4xl">
            {t('showcase.gallery.community')}
          </h2>

          <ul className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((item) => (
              <li key={item.id}>
                <figure>
                  <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-muted">
                    <FadeImage
                      src={item.thumbnailUrl || item.imageUrl}
                      alt={altFor(item, t)}
                      loading="lazy"
                      className="object-contain"
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    />
                  </div>
                  <figcaption className="mt-3">
                    <p className="flex items-baseline justify-between gap-4">
                      <span className="truncate font-semibold">{item.author}</span>
                      <time dateTime={item.createdAt} className="plate-caption shrink-0">
                        {formatShowcaseDate(item.createdAt, locale)}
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
    </>
  );
}

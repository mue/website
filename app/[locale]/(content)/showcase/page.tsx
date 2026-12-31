import Link from '@/app/components/Link';

import { DiscordIcon } from '@/app/components/BrandIcons';
import { Button } from '@/app/components/ui/Button';

import { GalleryTabs } from './_components/GalleryTabs';
import { PhotoShowcase } from './_components/PhotoShowcase';
import { SetupGallery } from './_components/SetupGallery';
import { T } from '@/app/lib/i18n/client';
import { getI18n } from '@/app/lib/i18n/server';
import { localizedMetadata } from '@/app/lib/i18n/metadata';
import type { MessageKey } from '@/app/lib/i18n/translate';

export function generateMetadata() {
  return localizedMetadata('/showcase', (t) => ({
    title: t('showcase.meta.title'),
    description: t('showcase.meta.description'),
  }));
}

const setups = {
  id: 'share',
  view: 'setups',
  steps: ['yours', 'screenshot', 'share'],
} as const;

const photography = {
  id: 'contribute',
  view: 'photography',
  steps: ['choose', 'resolution', 'send'],
} as const;

export default async function ShowcasePage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string }>;
}) {
  const showPhotos = (await searchParams).view === 'photography';
  const gallery = showPhotos ? photography : setups;
  const words = `showcase.${gallery.view}` as const;

  const { t } = await getI18n();

  return (
    <div className="mx-auto w-full max-w-7xl px-6 pt-16 pb-24 sm:pt-24 sm:pb-32 lg:px-12">
      <header className="mb-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h1 className="font-display text-[2.75rem] text-balance sm:text-6xl lg:text-7xl">
              {t('showcase.title')}
            </h1>
            <p className="mt-5 max-w-2xl text-base text-pretty text-muted-foreground sm:text-lg">
              {t('showcase.description')}
            </p>
          </div>
          <Button asChild size="lg">
            <a href={`#${gallery.id}`}>{t(`${words}.action`)}</a>
          </Button>
        </div>

        <GalleryTabs />
      </header>

      {showPhotos ? <PhotoShowcase /> : <SetupGallery />}

      <section
        id={gallery.id}
        aria-labelledby="share-title"
        className="mt-28 scroll-mt-24 rounded-xl bg-brand p-8 text-ink sm:mt-36 sm:p-14"
      >
        <h2 id="share-title" className="font-display text-[2.25rem] sm:text-5xl">
          {t(`${words}.title`)}
        </h2>
        <p className="mt-4 max-w-xl text-lg text-ink/80">{t(`${words}.description`)}</p>

        <ol className="mt-10 grid gap-6 sm:grid-cols-3">
          {gallery.steps.map((step, i) => (
            <li key={step} className="border-t border-ink/25 pt-4">
              <span className="tabular text-sm font-semibold text-ink/70">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-2 font-bold">{t(`${words}.steps.${step}.title` as MessageKey)}</h3>
              <p className="mt-1 text-[0.9375rem] text-ink/80">
                {t(`${words}.steps.${step}.body` as MessageKey)}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Button
            asChild
            size="lg"
            className="bg-ink text-white hover:bg-[color-mix(in_srgb,var(--ink)_80%,white)]"
          >
            <a href="https://discord.gg/zv8C9F8" target="_blank" rel="noreferrer">
              <DiscordIcon className="h-4 w-4" />
              {t('showcase.discord')}
            </a>
          </Button>
          {showPhotos && (
            <>
              <a
                href="https://github.com/mue/mue"
                target="_blank"
                rel="noreferrer"
                className="font-semibold underline underline-offset-4"
              >
                {t('showcase.github')}
              </a>
              <Link
                href="/docs/api/endpoints#images"
                className="font-semibold underline underline-offset-4"
              >
                {t('showcase.api')}
              </Link>
            </>
          )}

          <p className="text-[0.9375rem] text-ink/80">
            <T
              id="showcase.no_mue.text"
              values={{
                download: (
                  <Link
                    href="/download"
                    className="font-semibold text-ink underline decoration-ink/40 underline-offset-4 hover:decoration-ink"
                  >
                    {t('showcase.no_mue.download')}
                  </Link>
                ),
                demo: (
                  <Link
                    href="/demo"
                    className="font-semibold text-ink underline decoration-ink/40 underline-offset-4 hover:decoration-ink"
                  >
                    {t('showcase.no_mue.demo')}
                  </Link>
                ),
              }}
            />
          </p>
        </div>
      </section>
    </div>
  );
}

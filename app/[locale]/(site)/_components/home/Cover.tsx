'use client';

import { Suspense, use, useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from '@/app/components/Link';
import {
  Cloud,
  CloudFog,
  CloudLightning,
  CloudMoon,
  CloudRain,
  CloudSun,
  Moon,
  Shuffle,
  Snowflake,
  Sun,
} from 'lucide-react';

import { Button } from '@/app/components/ui/Button';
import { Skeleton } from '@/app/components/ui/Skeleton';
import { Tooltip, TooltipProvider } from '@/app/components/ui/Tooltip';

import { cn } from '@/app/lib/utils';
import { fetchCoverPhoto, type CoverPhoto } from '@/app/lib/mue-api';
import { blurHashToDataURL } from '@/app/lib/blurhash';

import { MuePhotoInfo } from '@/app/[locale]/(site)/_components/home/MueWidgets';
import type { HomeCover, HomeQuote } from '@/app/server/api/home-cover';
import { useI18n } from '@/app/lib/i18n/client';

function WeatherIcon({ code, className }: { code: string; className?: string }) {
  const night = code.endsWith('n');
  const Icon =
    {
      '01': night ? Moon : Sun,
      '02': night ? CloudMoon : CloudSun,
      '09': CloudRain,
      '10': CloudRain,
      '11': CloudLightning,
      '13': Snowflake,
      '50': CloudFog,
    }[code.slice(0, 2)] ?? Cloud;
  return <Icon className={className} aria-hidden="true" />;
}

export function Cover({ cover, quote }: { cover: Promise<HomeCover>; quote: Promise<HomeQuote> }) {
  const { t } = useI18n();

  return (
    <section
      aria-labelledby="cover-title"
      className="relative isolate flex min-h-[min(88svh,48rem)] flex-col overflow-hidden bg-ink text-white"
    >
      <Suspense fallback={null}>
        <CoverPhotoLayer cover={cover} />
      </Suspense>

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(0_0_0/0.5),rgb(0_0_0/0.25)_45%,transparent_75%)]"
      />

      <div className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-12 px-6 py-20 lg:grid-cols-[1fr_22rem] lg:px-12">
        <div className="max-w-xl [text-shadow:0_1px_12px_rgb(0_0_0/0.25)]">
          <h1
            id="cover-title"
            className="font-display text-[clamp(2.75rem,6vw,4.75rem)] text-balance"
          >
            {t('home.cover.title')}
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-white/90">
            {t('home.cover.description')}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 [text-shadow:none]">
            <Button asChild size="lg">
              <Link href="/download">{t('home.cover.start')}</Link>
            </Button>
            <Link
              href="/demo"
              className="py-2 text-sm font-medium underline-offset-4 [text-shadow:0_1px_12px_rgb(0_0_0/0.25)] hover:underline"
            >
              {t('home.cover.demo')}
            </Link>
          </div>
        </div>

        <aside
          aria-label={t('home.cover.examples')}
          className="hidden rounded-2xl bg-white/60 text-black shadow-[0_0_0_1px_#e7e3e9] backdrop-blur-xl lg:block dark:bg-black/35 dark:text-white dark:shadow-[0_0_0_1px_rgb(255_255_255/0.12)]"
        >
          <Suspense fallback={<CoverWidgetsSkeleton />}>
            <CoverWidgets cover={cover} quote={quote} />
          </Suspense>
        </aside>
      </div>
    </section>
  );
}

function CoverPhotoLayer({ cover }: { cover: Promise<HomeCover> }) {
  const { t } = useI18n();
  const initialPhoto = use(cover).photo;

  const [photo, setPhoto] = useState(initialPhoto);
  const [previous, setPrevious] = useState<CoverPhoto | null>(null);

  const [loading, setLoading] = useState(false);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);

  const imageRef = useRef<HTMLImageElement>(null);
  const loaded = loadedSrc === photo.src;
  const blurDataURL = useMemo(
    () => (photo.blurHash ? blurHashToDataURL(photo.blurHash) : undefined),
    [photo.blurHash],
  );

  useEffect(() => {
    const image = imageRef.current;
    if (image?.complete && image.naturalWidth > 0) setLoadedSrc(photo.src);
  }, [photo.src]);

  const shuffle = async () => {
    setLoading(true);

    const next = (await fetchCoverPhoto()) ?? null;

    if (next) {
      const img = new window.Image();
      img.src = next.src;

      await img.decode().catch(() => {});
      setPrevious(photo);
      setPhoto(next);
    }

    setLoading(false);
  };

  return (
    <>
      <div
        aria-hidden="true"
        className={cn(
          'absolute inset-0 -z-10 scale-105 bg-cover bg-center blur-[3px] motion-safe:transition-opacity motion-safe:duration-700',
          loaded && 'opacity-0',
        )}
        style={{
          backgroundColor: photo.colour,
          backgroundImage: blurDataURL ? `url("${blurDataURL}")` : undefined,
        }}
      />
      {previous && (
        <Image
          src={previous.src}
          alt=""
          aria-hidden="true"
          fill
          unoptimized
          loading="eager"
          className="-z-10 scale-105 object-cover blur-[3px]"
        />
      )}

      <Image
        key={photo.src}
        ref={imageRef}
        data-js-fade
        src={photo.src}
        alt={
          photo.location
            ? t('home.cover.location_alt', {
                location: photo.location,
                photographer: photo.photographer,
              })
            : ''
        }
        fill
        unoptimized
        loading="eager"
        fetchPriority="high"
        className={cn(
          '-z-10 scale-105 object-cover blur-[3px] motion-safe:transition-opacity motion-safe:duration-700',
          loaded ? 'opacity-100' : 'opacity-0',
          loaded && (previous ? 'animate-cover-turn' : 'animate-cover-settle'),
        )}
        onLoad={() => setLoadedSrc(photo.src)}
      />
      <div className="absolute right-6 bottom-6 left-6 flex items-center justify-end gap-3 lg:right-12">
        {photo.location && (
          <div aria-live="polite" className="min-w-0">
            <MuePhotoInfo location={photo.location} photographer={photo.photographer} />
          </div>
        )}

        <TooltipProvider delayDuration={300}>
          <Tooltip content={t('home.cover.another_photo')}>
            <button
              data-js-only
              type="button"
              onClick={shuffle}
              disabled={loading}
              className="grid h-12 w-12 shrink-0 cursor-pointer place-items-center rounded-xl bg-white/70 text-black shadow-[0_0_0_1px_#e7e3e9] backdrop-blur-[15px] transition-colors hover:bg-white/90 disabled:cursor-wait disabled:opacity-60 dark:bg-black/70 dark:text-white dark:shadow-[0_0_0_1px_#484848] dark:hover:bg-black/80"
              aria-label={t('home.cover.another_photo')}
            >
              <Shuffle className="h-5 w-5" />
            </button>
          </Tooltip>
        </TooltipProvider>
      </div>
    </>
  );
}

function CoverWidgets({
  cover,
  quote: quotePromise,
}: {
  cover: Promise<HomeCover>;
  quote: Promise<HomeQuote>;
}) {
  const { t } = useI18n();
  const { weather } = use(cover);
  const quote = use(quotePromise);

  return (
    <>
      {weather && (
        <div className="flex items-center gap-4 border-b border-black/10 px-6 py-5 dark:border-white/10">
          <WeatherIcon
            code={weather.icon}
            className="h-9 w-9 shrink-0 text-black/80 dark:text-white/90"
          />
          <div className="min-w-0">
            <p className="tabular text-2xl leading-none font-semibold">
              {t('home.cover.temperature', { value: weather.temp })}
            </p>
            <p className="mt-1.5 truncate text-sm text-[#333] dark:text-white/70 first-letter:uppercase">
              {weather.description}
              {weather.city && <> · {weather.city}</>}
            </p>
          </div>
        </div>
      )}

      <figure className="px-6 py-5">
        <blockquote className="leading-relaxed text-pretty wrap-anywhere">
          “{quote.quote}”
        </blockquote>

        {quote.author && (
          <figcaption className="mt-3 text-sm text-[#333] dark:text-white/70">
            {quote.author}
            {quote.authorOccupation && <span> · {quote.authorOccupation}</span>}
          </figcaption>
        )}
      </figure>
    </>
  );
}

function CoverWidgetsSkeleton() {
  const { t } = useI18n();

  return (
    <div aria-busy="true" aria-label={t('home.cover.loading')}>
      <div className="flex items-center gap-4 border-b border-black/10 px-6 py-5 dark:border-white/10">
        <Skeleton className="h-9 w-9 shrink-0 rounded-full bg-black/10 dark:bg-white/10" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-6 w-16 bg-black/10 dark:bg-white/10" />
          <Skeleton className="h-3.5 w-32 bg-black/10 dark:bg-white/10" />
        </div>
      </div>

      <div className="space-y-2.5 px-6 py-5">
        <Skeleton className="h-4 w-full bg-black/10 dark:bg-white/10" />
        <Skeleton className="h-4 w-4/5 bg-black/10 dark:bg-white/10" />
        <Skeleton className="mt-4 h-3.5 w-28 bg-black/10 dark:bg-white/10" />
      </div>
    </div>
  );
}

'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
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

import { Button } from '@/components/ui/button';
import { Tooltip, TooltipProvider } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { fetchCoverPhoto, type CoverPhoto } from '@/lib/mue-api';
import { blurHashToDataURL } from '@/lib/blurhash';
import { MuePhotoInfo } from '@/components/home/mue-widgets';
import type { HomeQuote, Visitor } from '@/server/api/home-cover';

type Weather = { temp: number; description: string; icon: string; city: string };

/** Weather for the visitor's location, as Cloudflare places them. */
function useVisitorWeather(visitor: Visitor | null) {
  const [weather, setWeather] = useState<Weather | null>(null);
  useEffect(() => {
    if (!visitor) return;
    let cancelled = false;
    fetch(`https://api.muetab.com/v2/weather?lat=${visitor.lat}&lon=${visitor.lon}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data?.main || !data.weather?.[0]) return;
        setWeather({
          temp: Math.round(data.main.temp - 273.15),
          description: data.weather[0].description,
          icon: data.weather[0].icon,
          city: visitor.city || data.name || '',
        });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [visitor]);
  return weather;
}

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

export function Cover({
  initialPhoto,
  quote,
  visitor,
}: {
  initialPhoto: CoverPhoto;
  quote: HomeQuote;
  visitor: Visitor | null;
}) {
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
  const weather = useVisitorWeather(visitor);

  useEffect(() => {
    const image = imageRef.current;
    if (image?.complete && image.naturalWidth > 0) setLoadedSrc(photo.src);
  }, [photo.src]);

  const shuffle = async () => {
    setLoading(true);
    const next = (await fetchCoverPhoto()) ?? null;
    if (next) {
      // decode first so the turn never reveals a blank frame
      const img = new Image();
      img.src = next.src;
      await img.decode().catch(() => {});
      setPrevious(photo);
      setPhoto(next);
    }
    setLoading(false);
  };

  return (
    <section
      aria-labelledby="cover-title"
      className="relative isolate flex min-h-[min(88svh,48rem)] flex-col overflow-hidden bg-ink text-white"
    >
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
        <img
          src={previous.src}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-10 h-full w-full scale-105 object-cover blur-[3px]"
        />
      )}
      <img
        key={photo.src}
        ref={imageRef}
        src={photo.src}
        alt={photo.location ? `${photo.location}, photographed by ${photo.photographer}` : ''}
        fetchPriority="high"
        className={cn(
          'absolute inset-0 -z-10 h-full w-full scale-105 object-cover blur-[3px] motion-safe:transition-opacity motion-safe:duration-700',
          loaded ? 'opacity-100' : 'opacity-0',
          loaded && (previous ? 'animate-cover-turn' : 'animate-cover-settle'),
        )}
        onLoad={() => setLoadedSrc(photo.src)}
      />
      {/* soft wash from the text side only; the rest of the photo stays clear */}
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
            Stop staring at blank tabs.
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-white/90">
            Mue is a free, open-source extension that fills every new tab with a beautiful photo, a
            quote and the widgets you choose.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 [text-shadow:none]">
            <Button variant="brand" asChild size="lg">
              <Link href="/download">Get Started</Link>
            </Button>
            <Link
              href="/demo"
              className="py-2 text-sm font-medium underline-offset-4 [text-shadow:0_1px_12px_rgb(0_0_0/0.25)] hover:underline"
            >
              Try the live demo
            </Link>
          </div>
        </div>

        {/* a small taste of the widgets */}
        <aside
          aria-label="Example Mue widgets"
          className="hidden rounded-2xl bg-black/35 shadow-[0_0_0_1px_rgb(255_255_255/0.12)] backdrop-blur-xl lg:block"
        >
          {weather && (
            <div className="flex items-center gap-4 border-b border-white/10 px-6 py-5">
              <WeatherIcon code={weather.icon} className="h-9 w-9 shrink-0 text-white/90" />
              <div className="min-w-0">
                <p className="tabular text-2xl leading-none font-semibold">{weather.temp}°C</p>
                <p className="mt-1.5 truncate text-sm text-white/70 first-letter:uppercase">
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
              <figcaption className="mt-3 text-sm text-white/70">
                {quote.author}
                {quote.authorOccupation && <span> · {quote.authorOccupation}</span>}
              </figcaption>
            )}
          </figure>
        </aside>
      </div>

      <div className="absolute right-6 bottom-6 left-6 flex items-center justify-end gap-3 lg:right-12">
        {photo.location && (
          <div aria-live="polite" className="min-w-0">
            <MuePhotoInfo location={photo.location} photographer={photo.photographer} />
          </div>
        )}
        <TooltipProvider delayDuration={300}>
          <Tooltip content="Show another photo">
            <button
              type="button"
              onClick={shuffle}
              disabled={loading}
              className="grid h-12 w-12 shrink-0 cursor-pointer place-items-center rounded-xl bg-black/70 text-white shadow-[0_0_0_1px_#484848] backdrop-blur-[15px] transition-colors hover:bg-black/80 disabled:cursor-wait disabled:opacity-60"
              aria-label="Show another photo"
            >
              <Shuffle className="h-5 w-5" />
            </button>
          </Tooltip>
        </TooltipProvider>
      </div>
    </section>
  );
}

import { useEffect, useState } from 'react';
import { Link } from '@tanstack/react-router';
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
import { cn } from '@/lib/utils';
import { fetchCoverPhoto, type CoverPhoto } from '@/lib/mue-api';
import { MuePhotoInfo } from '@/components/home/mue-widgets';
import type { Visitor } from '@/server/api/home-cover';

/** Real photos from Mue's own library (api.muetab.com), shipped locally as a fallback and for the feature plates. */
export const COVER_PHOTOS = [
  { src: '/home/cover/cover-1.webp', location: 'Palma, Spain', photographer: 'Alex Sparkes' },
  { src: '/home/cover/cover-2.webp', location: 'Cheshire, UK', photographer: 'David Ralph' },
  {
    src: '/home/cover/cover-3.webp',
    location: 'Longleat Safari Park, UK',
    photographer: 'Isaac Saunders',
  },
  { src: '/home/cover/cover-4.webp', location: 'Palma, Spain', photographer: 'Alex Sparkes' },
  { src: '/home/cover/cover-5.webp', location: 'Dublin, Ireland', photographer: 'David Ralph' },
  { src: '/home/cover/cover-6.webp', location: 'Dovedale, UK', photographer: 'Isaac Saunders' },
] as const;

type MueQuote = { quote: string; author: string; authorOccupation?: string };

const FALLBACK_QUOTE: MueQuote = {
  quote: 'It takes courage to grow up and become who you really are.',
  author: 'E.E. Cummings',
  authorOccupation: 'Poet',
};

export function useMueQuote() {
  const [quote, setQuote] = useState<MueQuote>(FALLBACK_QUOTE);
  useEffect(() => {
    let cancelled = false;
    fetch('https://api.muetab.com/quotes/random?language=English')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data?.quote && data.quote.length < 140) {
          setQuote({
            quote: data.quote,
            author: data.author && data.author !== 'Unknown' ? data.author : '',
            authorOccupation:
              data.authorOccupation?.trim() && data.authorOccupation.trim() !== 'Unknown'
                ? data.authorOccupation.trim()
                : undefined,
          });
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);
  return quote;
}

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
  visitor,
}: {
  initialPhoto: CoverPhoto;
  visitor: Visitor | null;
}) {
  const [photo, setPhoto] = useState(initialPhoto);
  const [previous, setPrevious] = useState<CoverPhoto | null>(null);
  const [loading, setLoading] = useState(false);
  const quote = useMueQuote();
  const weather = useVisitorWeather(visitor);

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
        src={photo.src}
        alt={photo.location ? `${photo.location}, photographed by ${photo.photographer}` : ''}
        fetchPriority="high"
        className={cn(
          'absolute inset-0 -z-10 h-full w-full scale-105 object-cover blur-[3px]',
          previous && 'animate-cover-turn',
        )}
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
              <Link to="/download">Get Started</Link>
            </Button>
            <Link
              to="/demo"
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
        <button
          type="button"
          onClick={shuffle}
          disabled={loading}
          className="grid h-12 w-12 shrink-0 cursor-pointer place-items-center rounded-xl bg-black/70 text-white shadow-[0_0_0_1px_#484848] backdrop-blur-[15px] transition-colors hover:bg-black/80 disabled:cursor-wait disabled:opacity-60"
          aria-label="Show another photo"
        >
          <Shuffle className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}

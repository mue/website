import 'server-only';
import { connection } from 'next/server';
import { getCloudflareContext } from '@opennextjs/cloudflare';

import { edgeCachedFetch, MINUTE } from '@/app/lib/edge-cache';
import { fetchCoverPhoto, type CoverPhoto } from '@/app/lib/mue-api';

export type Visitor = { city: string; lat: string; lon: string };
export type HomeQuote = { quote: string; author: string; authorOccupation?: string };
export type HomeWeather = { temp: number; description: string; icon: string; city: string };
export type HomeCover = { photo: CoverPhoto; weather: HomeWeather | null };

const FALLBACK_QUOTE: HomeQuote = {
  quote: 'It takes courage to grow up and become who you really are.',
  author: 'E.E. Cummings',
  authorOccupation: 'Poet',
};

/** Cover photo plus the visitor's approximate location from Cloudflare's request.cf. */
export async function getHomeCover() {
  await connection();
  const { cf } = await getCloudflareContext({ async: true });
  const visitor: Visitor | null =
    cf?.latitude && cf.longitude
      ? { city: cf.city ?? '', lat: String(cf.latitude), lon: String(cf.longitude) }
      : null;
  const [photo, weather] = await Promise.all([
    fetchCoverPhoto(),
    visitor ? fetchVisitorWeather(visitor) : Promise.resolve(null),
  ]);
  return { photo, visitor, weather };
}

async function fetchVisitorWeather(visitor: Visitor): Promise<HomeWeather | null> {
  try {
    // request.cf coordinates are city-level, so nearby visitors share a cached reading
    const res = await edgeCachedFetch(
      `https://api.muetab.com/v2/weather?lat=${visitor.lat}&lon=${visitor.lon}`,
      10 * MINUTE,
      { signal: AbortSignal.timeout(2000) },
    );
    if (!res.ok) return null;

    const data = await res.json();
    const current = data?.weather?.[0];
    if (
      !Number.isFinite(data?.main?.temp) ||
      typeof current?.description !== 'string' ||
      typeof current?.icon !== 'string'
    ) {
      return null;
    }

    return {
      temp: Math.round(data.main.temp - 273.15),
      description: current.description,
      icon: current.icon,
      city: visitor.city || (typeof data.name === 'string' ? data.name : ''),
    };
  } catch {
    return null;
  }
}

export async function getHomeQuote(): Promise<HomeQuote> {
  await connection();
  try {
    const res = await fetch('https://api.muetab.com/quotes/random?language=English', {
      signal: AbortSignal.timeout(2000),
    });
    if (!res.ok) return FALLBACK_QUOTE;

    const data = await res.json();
    if (typeof data?.quote !== 'string' || !data.quote.trim() || data.quote.length >= 140) {
      return FALLBACK_QUOTE;
    }

    return {
      quote: data.quote,
      author: typeof data.author === 'string' && data.author !== 'Unknown' ? data.author : '',
      authorOccupation:
        typeof data.authorOccupation === 'string' &&
        data.authorOccupation.trim() &&
        data.authorOccupation.trim() !== 'Unknown'
          ? data.authorOccupation.trim()
          : undefined,
    };
  } catch {
    return FALLBACK_QUOTE;
  }
}

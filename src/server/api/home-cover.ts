import 'server-only';
import { getCloudflareContext } from '@opennextjs/cloudflare';

import { fetchCoverPhoto } from '@/lib/mue-api';

export type Visitor = { city: string; lat: string; lon: string };
export type HomeQuote = { quote: string; author: string; authorOccupation?: string };

const FALLBACK_QUOTE: HomeQuote = {
  quote: 'It takes courage to grow up and become who you really are.',
  author: 'E.E. Cummings',
  authorOccupation: 'Poet',
};

/** Cover photo plus the visitor's approximate location from Cloudflare's request.cf. */
export async function getHomeCover() {
  const { cf } = await getCloudflareContext({ async: true });
  const visitor: Visitor | null =
    cf?.latitude && cf.longitude
      ? { city: cf.city ?? '', lat: String(cf.latitude), lon: String(cf.longitude) }
      : null;
  return { photo: await fetchCoverPhoto(), visitor };
}

export async function getHomeQuote(): Promise<HomeQuote> {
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

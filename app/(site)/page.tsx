import type { Metadata } from 'next';

import { getHomeCover, getHomeQuote } from '@/app/server/api/home-cover';
import { COVER_PHOTOS } from '@/app/lib/cover-photos';
import { showcaseItems } from '@/app/lib/showcase';

import { HomePage } from './HomePage';

// rendered per request so the photo and the visitor's location are fresh
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  title: 'Mue - Modifiable. User-centric. Experience.',
};

/** Fisher-Yates over a copy, so every visit opens on a different community setup. */
function shuffled<T>(items: readonly T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export default function Page() {
  // started here but not awaited: the page streams at once and each part waits for its own data
  const cover = getHomeCover().then(({ photo, weather }) => ({
    photo: photo ?? COVER_PHOTOS[Math.floor(Math.random() * COVER_PHOTOS.length)],
    weather,
  }));
  return (
    <HomePage
      cover={cover}
      quote={getHomeQuote()}
      // shuffled on the server so the hydrated client shows the same order
      setups={shuffled(showcaseItems)}
    />
  );
}

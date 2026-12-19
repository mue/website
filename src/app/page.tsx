import type { Metadata } from 'next';

import { getHomeCover, getHomeQuote } from '@/server/api/home-cover';
import { COVER_PHOTOS } from '@/lib/cover-photos';
import { showcaseItems } from '@/lib/showcase';

import { HomePage } from './home-page';

// rendered per request so the photo and the visitor's location are fresh
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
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

export default async function Page() {
  const [{ photo, weather }, quote] = await Promise.all([getHomeCover(), getHomeQuote()]);
  return (
    <HomePage
      coverPhoto={photo ?? COVER_PHOTOS[Math.floor(Math.random() * COVER_PHOTOS.length)]}
      quote={quote}
      weather={weather}
      // shuffled on the server so the hydrated client shows the same order
      setups={shuffled(showcaseItems)}
    />
  );
}

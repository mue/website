import type { Metadata } from 'next';

import { getHomeCover, getHomeQuote } from '@/app/server/api/home-cover';
import { COVER_PHOTOS } from '@/app/lib/cover-photos';
import { showcaseItems } from '@/app/lib/showcase';

import { HomePage } from './HomePage';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  title: 'Mue - Modifiable. User-centric. Experience.',
};

function shuffled<T>(items: readonly T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }

  return out;
}

export default function Page() {
  const cover = getHomeCover().then(({ photo, weather }) => ({
    photo: photo ?? COVER_PHOTOS[Math.floor(Math.random() * COVER_PHOTOS.length)],
    weather,
  }));

  return (
    <HomePage
      cover={cover}
      quote={getHomeQuote()}
      setups={shuffled(showcaseItems)}
    />
  );
}

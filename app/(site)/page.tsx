import type { Metadata } from 'next';

import { getHomeCover, getHomeQuote } from '@/app/server/api/home-cover';
import { COVER_PHOTOS } from '@/app/lib/cover-photos';
import { showcaseItems } from '@/app/lib/showcase';

import { HomePage } from './HomePage';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  title: 'Mue - Modifiable. User-centric. Experience.',
};

export default function Page() {
  // Started here but not awaited: the static shell renders at once and Cover's Suspense
  // boundaries stream the per-visitor photo, weather and quote.
  const cover = getHomeCover().then(({ photo, weather }) => ({
    photo: photo ?? COVER_PHOTOS[0],
    weather,
  }));
  return <HomePage cover={cover} quote={getHomeQuote()} setups={[...showcaseItems]} />;
}

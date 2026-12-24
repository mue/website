import { COVER_PHOTOS } from '@/app/lib/cover-photos';
import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from '@/app/lib/og/card';
import { localImage } from '@/app/lib/og/local';

export const alt = 'What is Mue?';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const photo = COVER_PHOTOS[0];
  const artwork = await localImage(photo.src);

  return ogCard({
    label: 'About',
    title: 'What is Mue?',
    description: 'A free, open-source new tab extension.',
    path: '/about',
    image: artwork && { ...artwork, photographer: photo.photographer },
  });
}

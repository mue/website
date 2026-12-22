import { COVER_PHOTOS } from '@/app/lib/cover-photos';
import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from '@/app/lib/og/card';
import { localImage } from '@/app/lib/og/local';

export const alt = 'Mue Desktop for Windows, macOS and Linux';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const photo = COVER_PHOTOS[3];
  const artwork = await localImage(photo.src);

  return ogCard({
    label: 'Desktop',
    title: 'Mue for your desktop',
    description: 'A new wallpaper every so often, on Windows, macOS and Linux.',
    path: '/desktop',
    image: artwork && { ...artwork, photographer: photo.photographer },
  });
}

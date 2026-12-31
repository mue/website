import { COVER_PHOTOS } from '@/app/lib/cover-photos';
import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from '@/app/lib/og/card';
import { localImage } from '@/app/lib/og/local';
import { inEnglish } from '@/app/lib/i18n/static-params';

export const alt = 'About Mue';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const generateStaticParams = inEnglish();

export default async function Image() {
  const photo = COVER_PHOTOS[0];
  const artwork = await localImage(photo.src);

  return ogCard({
    label: 'About',
    title: 'A better new tab, made by volunteers.',
    description: 'Our story since 2017.',
    path: '/about',
    image: artwork && { ...artwork, photographer: photo.photographer },
  });
}

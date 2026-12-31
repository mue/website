import { COMPARE_HEADING } from '@/app/lib/compare';
import { COVER_PHOTOS } from '@/app/lib/cover-photos';
import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from '@/app/lib/og/card';
import { localImage } from '@/app/lib/og/local';
import { inEnglish } from '@/app/lib/i18n/static-params';

export const alt = COMPARE_HEADING;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const generateStaticParams = inEnglish();

export default async function Image() {
  const photo = COVER_PHOTOS[3];
  const artwork = await localImage(photo.src);

  return ogCard({
    label: 'Compare',
    title: COMPARE_HEADING,
    description: 'Next to Momentum, Bonjourr and Tabliss.',
    path: '/compare',
    image: artwork && { ...artwork, photographer: photo.photographer },
  });
}

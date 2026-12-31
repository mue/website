import { COVER_PHOTOS } from '@/app/lib/cover-photos';
import { Browsers } from '@/app/lib/og/browsers';
import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from '@/app/lib/og/card';
import { localImage } from '@/app/lib/og/local';
import { inEnglish } from '@/app/lib/i18n/static-params';

export const alt = 'Download Mue for Chrome, Edge, Firefox and Whale';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const generateStaticParams = inEnglish();

export default async function Image() {
  const photo = COVER_PHOTOS[0];
  const artwork = await localImage(photo.src);

  return ogCard({
    label: 'Download',
    title: 'Get Mue for your browser',
    description: <Browsers />,
    path: '/download',
    image: artwork && { ...artwork, photographer: photo.photographer },
  });
}

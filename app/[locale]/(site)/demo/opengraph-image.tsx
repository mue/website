import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from '@/app/lib/og/card';
import { localImage } from '@/app/lib/og/local';
import { inEnglish } from '@/app/lib/i18n/static-params';

export const alt = 'Try Mue in your browser, showing the clock and greeting over a harbour';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const generateStaticParams = inEnglish();

export default async function Image() {
  return ogCard({
    label: 'Demo',
    title: 'Try Mue',
    description: 'No installation needed.',
    path: '/demo',
    image: await localImage('/muetab_screenshot_2.webp'),
  });
}

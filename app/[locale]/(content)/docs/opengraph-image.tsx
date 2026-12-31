import { OG_CONTENT_TYPE, OG_SIZE } from '@/app/lib/og/card';
import { docsCard } from '@/app/lib/og/docs';
import { inEnglish } from '@/app/lib/i18n/static-params';

export const alt = 'Mue documentation';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const generateStaticParams = inEnglish();

export default function Image() {
  return docsCard();
}

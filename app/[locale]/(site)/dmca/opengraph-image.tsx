import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from '@/app/lib/og/card';
import { Emblem } from '@/app/lib/og/illustrations';
import { inEnglish } from '@/app/lib/i18n/static-params';

export const alt = 'Mue DMCA policy';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const generateStaticParams = inEnglish();

export default function Image() {
  return ogCard({
    label: 'DMCA',
    title: 'DMCA policy',
    description: 'Notices and takedown requests.',
    illustration: <Emblem name="copyright" />,
    path: '/dmca',
  });
}

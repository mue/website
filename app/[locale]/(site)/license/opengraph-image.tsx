import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from '@/app/lib/og/card';
import { Emblem } from '@/app/lib/og/illustrations';
import { inEnglish } from '@/app/lib/i18n/static-params';

export const alt = 'Mue licenses';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const generateStaticParams = inEnglish();

export default function Image() {
  return ogCard({
    label: 'License',
    title: 'Open source licenses',
    description: 'BSD-3-Clause and MIT',
    illustration: <Emblem name="license" />,
    path: '/license',
  });
}

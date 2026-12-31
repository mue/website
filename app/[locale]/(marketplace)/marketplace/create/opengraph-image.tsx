import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from '@/app/lib/og/card';
import { IconStack, Outline } from '@/app/lib/og/illustrations';
import { inEnglish } from '@/app/lib/i18n/static-params';

export const alt = 'Make something for the Mue marketplace';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const generateStaticParams = inEnglish();

export default function Image() {
  return ogCard({
    label: 'Marketplace',
    title: 'Make something for Mue',
    description: 'Widgets, setups, photos and quotes. No code.',
    path: '/marketplace/create',
    illustration: (
      <IconStack
        icons={[
          <Outline key="photos" name="photos" />,
          <Outline key="quotes" name="quotes" color="#ee4a23" />,
          <Outline key="presets" name="presets" />,
        ]}
      />
    ),
  });
}

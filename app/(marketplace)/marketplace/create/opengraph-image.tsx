import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from '@/app/lib/og/card';
import { IconStack, Outline } from '@/app/lib/og/illustrations';

export const alt = 'Create a Mue marketplace pack';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogCard({
    label: 'Marketplace',
    title: 'Create a pack',
    description: 'Share your photos, quotes or presets.',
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

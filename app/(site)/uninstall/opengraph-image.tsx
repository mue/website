import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from '@/app/lib/og/card';
import { Emblem } from '@/app/lib/og/illustrations';

export const alt = 'Mue feedback survey';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogCard({
    label: 'Feedback',
    title: 'Share your feedback',
    description: 'Help us improve Mue.',
    path: '/uninstall',
    illustration: <Emblem name="feedback" />,
  });
}

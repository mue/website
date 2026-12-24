import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from '@/app/lib/og/card';
import { PageDrawing } from '@/app/lib/og/illustrations';

export const alt = 'A Mue setup, shared with you';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogCard({
    title: 'A Mue setup, shared with you',
    description: 'See what’s in it, then add it to your new tab.',
    path: '/',
    illustration: <PageDrawing />,
  });
}

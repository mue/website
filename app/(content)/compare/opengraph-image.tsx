import { articleCard } from '@/app/lib/og/article';
import { OG_CONTENT_TYPE, OG_SIZE } from '@/app/lib/og/card';

export const alt = 'Which new tab extension suits you?';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return articleCard('compare', alt, '/compare');
}

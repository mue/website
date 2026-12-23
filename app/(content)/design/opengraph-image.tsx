import { design } from '@/app/lib/docs';
import { OG_CONTENT_TYPE, OG_SIZE } from '@/app/lib/og/card';
import { docsCard } from '@/app/lib/og/docs';

export const alt = 'Mue design system';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return docsCard([], design);
}

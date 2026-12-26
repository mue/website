import { findArticle } from '@/app/lib/articles';
import { articleCard } from '@/app/lib/og/article';
import { OG_CONTENT_TYPE, OG_SIZE } from '@/app/lib/og/card';

const { section, heading, path } = findArticle('alternatives')!;

export const alt = heading;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return articleCard(section, heading, path);
}

import { notFound } from 'next/navigation';

import { articlesIn, findArticle } from '@/app/lib/articles';
import { articleCard } from '@/app/lib/og/article';
import { OG_CONTENT_TYPE, OG_SIZE } from '@/app/lib/og/card';

export const alt = 'A page about new tabs from Mue';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return articlesIn('compare').map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const article = findArticle('compare', (await params).slug);
  if (!article) notFound();

  return articleCard(article.section, article.heading, article.path);
}

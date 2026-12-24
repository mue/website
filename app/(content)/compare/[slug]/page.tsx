import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { ArticlePage, articleMetadata } from '@/app/(content)/_components/ArticlePage';

import { articlesIn, findArticle } from '@/app/lib/articles';

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return articlesIn('compare').map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const article = findArticle('compare', (await params).slug);
  return article ? articleMetadata(article) : {};
}

export default async function Page({ params }: PageProps) {
  const article = findArticle('compare', (await params).slug);
  if (!article) notFound();

  return <ArticlePage article={article} />;
}

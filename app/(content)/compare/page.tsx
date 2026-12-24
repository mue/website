import { ArticlePage, articleMetadata } from '@/app/(content)/_components/ArticlePage';

import { findArticle } from '@/app/lib/articles';

const article = findArticle('compare')!;

export const metadata = articleMetadata(article);

export default function ComparePage() {
  return <ArticlePage article={article} />;
}

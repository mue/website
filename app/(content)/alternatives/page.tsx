import { ArticlePage, articleMetadata } from '@/app/(content)/_components/ArticlePage';

import { findArticle } from '@/app/lib/articles';

const article = findArticle('alternatives')!;

export const metadata = articleMetadata(article);

export default function AlternativesPage() {
  return <ArticlePage article={article} />;
}

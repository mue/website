import { ArticlePage, articleMetadata } from '@/app/(content)/_components/ArticlePage';

import { findArticle } from '@/app/lib/articles';

const article = findArticle('use-cases')!;

export const metadata = articleMetadata(article);

export default function UseCasesPage() {
  return <ArticlePage article={article} />;
}

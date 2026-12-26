import { ArticlePage, articleMetadata } from '@/app/(content)/_components/ArticlePage';

import { findArticle } from '@/app/lib/articles';

const article = findArticle('pricing')!;

export const metadata = articleMetadata(article);

export default function PricingPage() {
  return <ArticlePage article={article} />;
}

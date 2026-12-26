import { ArticlePage, articleMetadata } from '@/app/(content)/_components/ArticlePage';

import { findArticle } from '@/app/lib/articles';

const article = findArticle('integrations')!;

export const metadata = articleMetadata(article);

export default function IntegrationsPage() {
  return <ArticlePage article={article} />;
}

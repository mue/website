import type { Metadata } from 'next';

import { DocsArticle, docsMetadata } from '@/app/[locale]/(content)/docs/_components/DocsArticle';

import { docsNodes } from '@/app/lib/docs';
import { inEnglish } from '@/app/lib/i18n/static-params';

type DocsPageProps = { params: Promise<{ slug: string[] }> };

export const generateStaticParams = inEnglish(() => {
  return docsNodes.filter(({ slug }) => slug[0] !== 'design').map(({ slug }) => ({ slug }));
});

export async function generateMetadata({ params }: DocsPageProps): Promise<Metadata> {
  return docsMetadata((await params).slug);
}

export default async function DocsArticlePage({ params }: DocsPageProps) {
  return <DocsArticle slug={(await params).slug} />;
}

import type { Metadata } from 'next';

import { DocsArticle, docsMetadata } from '@/app/(content)/docs/_components/DocsArticle';

import { docsNodes } from '@/app/lib/docs';

type DocsPageProps = { params: Promise<{ slug: string[] }> };

/** The design system has its own route in docs/design, for its demos. */
export function generateStaticParams() {
  return docsNodes.filter(({ slug }) => slug[0] !== 'design').map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: DocsPageProps): Promise<Metadata> {
  return docsMetadata((await params).slug);
}

export default async function DocsArticlePage({ params }: DocsPageProps) {
  return <DocsArticle slug={(await params).slug} />;
}

import type { Metadata } from 'next';

import {
  DocsArticle,
  docsMetadata,
  docsStaticParams,
} from '@/app/(content)/docs/_components/DocsArticle';

import { docs } from '@/app/lib/docs';

type DocsPageProps = { params: Promise<{ slug: string[] }> };

export function generateStaticParams() {
  return docsStaticParams(docs);
}

export async function generateMetadata({ params }: DocsPageProps): Promise<Metadata> {
  return docsMetadata(docs, (await params).slug);
}

export default async function DocsArticlePage({ params }: DocsPageProps) {
  return <DocsArticle collection={docs} slug={(await params).slug} />;
}

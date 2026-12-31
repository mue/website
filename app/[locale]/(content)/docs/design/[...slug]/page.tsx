import type { Metadata } from 'next';

import { DocsArticle, docsMetadata } from '@/app/[locale]/(content)/docs/_components/DocsArticle';
import { ComponentGallery } from '@/app/[locale]/(content)/docs/design/_components/ComponentGallery';
import { features } from '@/app/[locale]/(content)/docs/design/_components/features';

import { docsNodes } from '@/app/lib/docs';
import { inEnglish } from '@/app/lib/i18n/static-params';

type DesignPageProps = { params: Promise<{ slug: string[] }> };

export const generateStaticParams = inEnglish(() => {
  return docsNodes
    .filter(({ slug }) => slug[0] === 'design' && slug.length > 1)
    .map(({ slug }) => ({ slug: slug.slice(1) }));
});

export async function generateMetadata({ params }: DesignPageProps): Promise<Metadata> {
  return docsMetadata(['design', ...(await params).slug]);
}

export default async function DesignArticlePage({ params }: DesignPageProps) {
  const { slug } = await params;
  const path = slug.join('/');
  const Feature = features[path];

  return (
    <DocsArticle
      slug={['design', ...slug]}
      feature={Feature && <Feature />}
      sectionContent={path === 'components' ? <ComponentGallery /> : undefined}
    />
  );
}

import type { Metadata } from 'next';

import {
  DocsArticle,
  docsMetadata,
  docsStaticParams,
} from '@/app/(content)/docs/_components/DocsArticle';
import { ComponentGallery } from '@/app/(content)/design/_components/ComponentGallery';
import { features } from '@/app/(content)/design/_components/features';

import { design } from '@/app/lib/docs';

type DesignPageProps = { params: Promise<{ slug: string[] }> };

export function generateStaticParams() {
  return docsStaticParams(design);
}

export async function generateMetadata({ params }: DesignPageProps): Promise<Metadata> {
  return docsMetadata(design, (await params).slug);
}

export default async function DesignArticlePage({ params }: DesignPageProps) {
  const { slug } = await params;
  const path = slug.join('/');
  const Feature = features[path];

  return (
    <DocsArticle
      collection={design}
      slug={slug}
      feature={Feature && <Feature />}
      sectionContent={path === 'components' ? <ComponentGallery /> : undefined}
      caption={
        <a
          href={`/design/${path}.md`}
          className="underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
        >
          View as Markdown
        </a>
      }
    />
  );
}

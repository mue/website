import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

import { GitHubIcon } from '@/app/components/BrandIcons';
import { DocsShell } from '@/app/(content)/docs/_components/DocsShell';
import { CodeBlockCopy } from '@/app/(content)/docs/_components/CodeBlockCopy';
import { BlogProse } from '@/app/(content)/_components/BlogProse';
import { BreadcrumbJsonLd, TechArticleJsonLd } from '@/app/components/JsonLd';
import { buttonVariants } from '@/app/components/ui/Button';

import {
  flattenTree,
  type DocsCollection,
  type DocMeta,
  type DocTreeNode,
  type LoadedDoc,
} from '@/app/lib/docs';
import { cn } from '@/app/lib/utils';
import { OG_DEFAULTS, SITE_URL, TWITTER_DEFAULTS } from '@/app/lib/constants/site';

export async function docsStaticParams(collection: DocsCollection) {
  return flattenTree(await collection.getTree()).map(({ slug }) => ({ slug }));
}

function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = `${SITE_URL}${path}`;
  const image = { url: `/og${path}`, width: 1200, height: 630, alt: title };

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { ...OG_DEFAULTS, url, title, description, images: [image] },
    twitter: { ...TWITTER_DEFAULTS, title, description, images: [image] },
  };
}

export async function docsMetadata(collection: DocsCollection, slug: string[]): Promise<Metadata> {
  const { basePath, name, shortName } = collection;
  const [doc, tree] = await Promise.all([collection.getBySlug(slug), collection.getTree()]);
  const page = doc?.frontmatter ?? findNode(tree, slug);

  if (!page) return { title: `${name} | Mue` };

  const topicCount = doc ? 0 : (findNode(tree, slug)?.children?.length ?? 0);
  const description =
    doc?.frontmatter.description ??
    (topicCount > 0
      ? `Explore ${topicCount} ${topicCount === 1 ? 'topic' : 'topics'} in ${page.title}.`
      : `Learn about ${page.title} in the Mue ${name.toLowerCase()}.`);

  return pageMetadata(
    `${basePath}/${slug.join('/')}`,
    `${page.title} | Mue ${shortName}`,
    description,
  );
}

function findNode(tree: DocTreeNode[], slug: string[]) {
  if (slug.length === 0) return null;
  const flattened = flattenTree(tree);
  return flattened.find((node) => node.slug.join('/') === slug.join('/')) ?? null;
}

function findTitle(tree: DocTreeNode[], slug: string[]) {
  return findNode(tree, slug)?.title;
}

function computeReadingTime(words: number) {
  const minutes = Math.max(1, Math.round(words / 180));
  return `${minutes} min read`;
}

function toBreadcrumbItems(breadcrumb: { label: string; href?: string }[], currentUrl: string) {
  return [
    { position: 1, name: 'Home', item: SITE_URL },
    ...breadcrumb.map((entry, index) => ({
      position: index + 2,
      name: entry.label,
      item: entry.href ? `${SITE_URL}${entry.href}` : currentUrl,
    })),
  ];
}

type DocsArticleProps = {
  collection: DocsCollection;
  slug: string[];
  /** Shown between the page's heading and its text. */
  feature?: ReactNode;
  /** Replaces the list of pages on a section's own page. */
  sectionContent?: ReactNode;
  /** Shown under the heading instead of the reading time. */
  caption?: ReactNode;
};

export async function DocsArticle({ slug, ...props }: DocsArticleProps) {
  const { collection } = props;
  const [doc, tree] = await Promise.all([collection.getBySlug(slug), collection.getTree()]);

  if (doc) {
    return (
      <DocsArticleContent {...props} doc={doc} tree={tree} pages={await collection.getPages()} />
    );
  }

  const section = findNode(tree, slug);
  if (!section) notFound();

  return (
    <DocsSectionContent
      {...props}
      section={section}
      tree={tree}
      docsMeta={await collection.getAllMeta()}
    />
  );
}

type DocsArticleContentProps = Omit<DocsArticleProps, 'slug' | 'sectionContent'> & {
  doc: LoadedDoc;
  tree: DocTreeNode[];
  pages: DocTreeNode[];
};

function DocsArticleContent({
  collection,
  doc,
  tree,
  pages,
  feature,
  caption,
}: DocsArticleContentProps) {
  const { basePath, name, repository } = collection;
  const currentIndex = pages.findIndex((node) => node.slug.join('/') === doc.slug.join('/'));
  const previous = currentIndex > 0 ? pages[currentIndex - 1] : null;
  const next =
    currentIndex !== -1 && currentIndex < pages.length - 1 ? pages[currentIndex + 1] : null;

  const breadcrumb = [
    { label: name, href: basePath },
    ...doc.slug.slice(0, -1).map((_, index) => {
      const segments = doc.slug.slice(0, index + 1);
      return {
        label: findTitle(tree, segments) ?? segments[index],
        href: `${basePath}/${segments.join('/')}`,
      };
    }),
    { label: doc.frontmatter.title },
  ];

  const url = `${SITE_URL}${basePath}/${doc.slug.join('/')}`;

  return (
    <DocsShell
      toc={doc.toc}
      breadcrumb={breadcrumb}
      header={
        <div className="max-w-2xl">
          <h1 className="font-display text-[2.5rem] text-balance md:text-5xl">
            {doc.frontmatter.title}
          </h1>
          {doc.frontmatter.description && (
            <p className="mt-4 text-base text-pretty text-muted-foreground md:text-lg">
              {doc.frontmatter.description}
            </p>
          )}
          <div className="plate-caption mt-4">{caption ?? computeReadingTime(doc.wordCount)}</div>
        </div>
      }
    >
      <TechArticleJsonLd
        headline={doc.frontmatter.title}
        description={doc.frontmatter.description}
        url={url}
        wordCount={doc.wordCount}
      />
      <BreadcrumbJsonLd items={toBreadcrumbItems(breadcrumb, url)} />
      {feature}
      <CodeBlockCopy />
      <BlogProse html={doc.content} className="docs-prose" />

      {(previous || next) && (
        <nav aria-label="More docs" className="grid gap-4 sm:grid-cols-2">
          {previous ? (
            <PagerLink node={previous} direction="previous" />
          ) : (
            <span className="hidden sm:block" />
          )}
          {next && <PagerLink node={next} direction="next" />}
        </nav>
      )}

      <section
        aria-labelledby="docs-missing"
        className="flex flex-col gap-5 rounded-xl bg-muted/60 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
      >
        <div>
          <h2 id="docs-missing" className="text-lg font-semibold">
            Missing something?
          </h2>
          <p className="mt-1 text-[0.9375rem] text-muted-foreground">
            If you can see an area that needs more detail, feel free to improve it!
          </p>
        </div>
        <a
          href={repository}
          target="_blank"
          rel="noreferrer"
          className={buttonVariants({ variant: 'outline', className: 'shrink-0' })}
        >
          <GitHubIcon className="size-4" />
          Contribute on GitHub
        </a>
      </section>
    </DocsShell>
  );
}

function PagerLink({ node, direction }: { node: DocTreeNode; direction: 'previous' | 'next' }) {
  const isNext = direction === 'next';
  const Icon = isNext ? ChevronRight : ChevronLeft;

  return (
    <Link
      href={node.href as any}
      className={cn(
        'group flex flex-col gap-1 rounded-xl bg-muted/60 p-5 transition-colors hover:bg-muted',
        isNext && 'items-end text-right',
      )}
    >
      <span className="plate-caption flex items-center gap-1">
        {!isNext && <Icon className="size-3.5" />}
        {isNext ? 'Next' : 'Previous'}
        {isNext && <Icon className="size-3.5" />}
      </span>
      <span className="font-semibold transition-colors group-hover:text-brand-ink">
        {node.title}
      </span>
    </Link>
  );
}

type DocsSectionContentProps = Pick<DocsArticleProps, 'collection' | 'sectionContent'> & {
  section: DocTreeNode;
  tree: DocTreeNode[];
  docsMeta: DocMeta[];
};

function DocsSectionContent({
  collection,
  section,
  tree,
  docsMeta,
  sectionContent,
}: DocsSectionContentProps) {
  const {
    basePath,
    name,
    pageNoun: [one, many],
  } = collection;

  const breadcrumb = [
    { label: name, href: basePath },
    ...section.slug.slice(0, -1).map((_, index) => {
      const segments = section.slug.slice(0, index + 1);
      return {
        label: findTitle(tree, segments) ?? segments[index],
        href: `${basePath}/${segments.join('/')}`,
      };
    }),
    { label: section.title },
  ];

  const children = section.children ?? [];
  const getMetaDescription = (slug: string[]) =>
    docsMeta.find((item) => item.slug.join('/') === slug.join('/'))?.description;
  const url = `${SITE_URL}${basePath}/${section.slug.join('/')}`;

  return (
    <DocsShell
      breadcrumb={breadcrumb}
      header={
        <div className="max-w-2xl">
          <h1 className="font-display text-[2.5rem] text-balance md:text-5xl">{section.title}</h1>
          <p className="mt-4 text-base text-pretty text-muted-foreground md:text-lg">
            {children.length > 0
              ? `${children.length} ${children.length === 1 ? one : many} in this section.`
              : `${section.title} doesn't have published ${many} yet.`}
          </p>
        </div>
      }
    >
      <BreadcrumbJsonLd items={toBreadcrumbItems(breadcrumb, url)} />
      {sectionContent ? (
        sectionContent
      ) : children.length === 0 ? (
        <p className="rounded-xl bg-muted/60 p-6 text-[0.9375rem] text-muted-foreground">
          We&apos;re still working on documentation for this area. Check back soon!
        </p>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {children.map((child) => {
            const description = getMetaDescription(child.slug);
            const subtopics = child.children ?? [];

            return (
              <li key={child.slug.join('/')}>
                <Link
                  href={child.href as any}
                  className="group flex h-full flex-col rounded-xl bg-muted/60 p-5 transition-colors hover:bg-muted"
                >
                  <span className="flex items-center gap-2 font-semibold transition-colors group-hover:text-brand-ink">
                    {child.title}
                    <ArrowRight className="size-4 text-brand-ink transition-transform group-hover:translate-x-1" />
                  </span>
                  {description && (
                    <span className="mt-1 text-[0.9375rem] text-muted-foreground">
                      {description}
                    </span>
                  )}
                  {subtopics.length > 0 && (
                    <span className="mt-1 text-[0.9375rem] text-muted-foreground">
                      {subtopics.map((item) => item.title).join(' · ')}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </DocsShell>
  );
}

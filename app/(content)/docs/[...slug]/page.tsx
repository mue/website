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

import type { DocTreeNode } from '@/app/lib/docs';
import { getAllDocsMeta, getDocBySlug, getDocsTree } from '@/app/lib/docs';
import { cn } from '@/app/lib/utils';
import { OG_DEFAULTS, SITE_URL, TWITTER_DEFAULTS } from '@/app/lib/constants/site';

type DocsPageProps = { params: Promise<{ slug: string[] }> };

export async function generateStaticParams() {
  const [tree, docsMeta] = await Promise.all([getDocsTree(), getAllDocsMeta()]);
  const slugs = new Set([
    ...docsMeta.map((doc) => doc.slug.join('/')),
    ...flattenTree(tree).map((node) => node.slug.join('/')),
  ]);
  return [...slugs].filter(Boolean).map((slug) => ({ slug: slug.split('/') }));
}

/** The page's share card, from app/og/docs/[...slug]/route.tsx. */
function shareCard(slug: string[], title: string, description: string): Metadata {
  const url = `${SITE_URL}/docs/${slug.join('/')}`;
  const image = { url: `/og/docs/${slug.join('/')}`, width: 1200, height: 630, alt: title };
  return {
    openGraph: { ...OG_DEFAULTS, url, title, description, images: [image] },
    twitter: { ...TWITTER_DEFAULTS, title, description, images: [image] },
  };
}

export async function generateMetadata({ params }: DocsPageProps): Promise<Metadata> {
  const slug = (await params).slug.filter(Boolean);
  const [doc, tree] = await Promise.all([getDocBySlug(slug), getDocsTree()]);

  if (!doc) {
    const section = findNode(tree, slug);
    if (section) {
      const topicCount = section.children?.length ?? 0;
      const description =
        topicCount > 0
          ? `Explore ${topicCount} ${topicCount === 1 ? 'topic' : 'topics'} in ${section.title}.`
          : `Learn about ${section.title} in the Mue documentation.`;
      return {
        title: `${section.title} | Mue Docs`,
        description,
        ...shareCard(slug, `${section.title} | Mue Docs`, description),
      };
    }
    return { title: 'Documentation | Mue' };
  }

  const title = `${doc.frontmatter.title} | Mue Docs`;
  const description =
    doc.frontmatter.description ?? `Learn about ${doc.frontmatter.title} in the Mue documentation.`;
  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}/docs/${slug.join('/')}` },
    ...shareCard(slug, title, description),
  };
}

function flattenTree(tree: DocTreeNode[]): DocTreeNode[] {
  const nodes: DocTreeNode[] = [];
  const walk = (items: DocTreeNode[]) => {
    items.forEach((item) => {
      nodes.push(item);
      if (item.children) walk(item.children);
    });
  };
  walk(tree);
  return nodes;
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

export default async function DocsArticlePage({ params }: DocsPageProps) {
  const normalizedSlug = (await params).slug.filter(Boolean);
  const [doc, tree, docsMeta] = await Promise.all([
    getDocBySlug(normalizedSlug),
    getDocsTree(),
    getAllDocsMeta(),
  ]);

  const section = findNode(tree, normalizedSlug);

  if (!doc && section) {
    return <DocsSectionContent section={section} tree={tree} docsMeta={docsMeta} />;
  }

  if (!doc) {
    notFound();
  }

  return <DocsArticleContent doc={doc} tree={tree} />;
}

type LoadedDoc = NonNullable<Awaited<ReturnType<typeof getDocBySlug>>>;

type DocsArticleContentProps = {
  doc: LoadedDoc;
  tree: DocTreeNode[];
};

function DocsArticleContent({ doc, tree }: DocsArticleContentProps) {
  // previous / next follow the sidebar's reading order
  const pages = flattenTree(tree).filter((node) => node.hasPage);
  const currentIndex = pages.findIndex((node) => node.slug.join('/') === doc.slug.join('/'));
  const previous = currentIndex > 0 ? pages[currentIndex - 1] : null;
  const next =
    currentIndex !== -1 && currentIndex < pages.length - 1 ? pages[currentIndex + 1] : null;

  const breadcrumb = [
    { label: 'Documentation', href: '/docs' },
    ...doc.slug.slice(0, -1).map((_, index) => {
      const segments = doc.slug.slice(0, index + 1);
      return {
        label: findTitle(tree, segments) ?? segments[index],
        href: `/docs/${segments.join('/')}`,
      };
    }),
    { label: doc.frontmatter.title },
  ];

  const url = `${SITE_URL}/docs/${doc.slug.join('/')}`;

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
          <p className="plate-caption mt-4">{computeReadingTime(doc.wordCount)}</p>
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
          href="https://github.com/mue/docs"
          target="_blank"
          rel="noreferrer"
          className={cn(
            buttonVariants({ variant: 'ghost' }),
            'shrink-0 bg-background hover:bg-background/70',
          )}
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

type DocsSectionContentProps = {
  section: DocTreeNode;
  tree: DocTreeNode[];
  docsMeta: Awaited<ReturnType<typeof getAllDocsMeta>>;
};

function DocsSectionContent({ section, tree, docsMeta }: DocsSectionContentProps) {
  const breadcrumb = [
    { label: 'Documentation', href: '/docs' },
    ...section.slug.slice(0, -1).map((_, index) => {
      const segments = section.slug.slice(0, index + 1);
      return {
        label: findTitle(tree, segments) ?? segments[index],
        href: `/docs/${segments.join('/')}`,
      };
    }),
    { label: section.title },
  ];

  const children = section.children ?? [];
  const getMetaDescription = (slug: string[]) =>
    docsMeta.find((item) => item.slug.join('/') === slug.join('/'))?.description;
  const url = `${SITE_URL}/docs/${section.slug.join('/')}`;

  return (
    <DocsShell
      breadcrumb={breadcrumb}
      header={
        <div className="max-w-2xl">
          <h1 className="font-display text-[2.5rem] text-balance md:text-5xl">{section.title}</h1>
          <p className="mt-4 text-base text-pretty text-muted-foreground md:text-lg">
            {children.length > 0
              ? `${children.length} ${children.length === 1 ? 'guide' : 'guides'} in this section.`
              : `${section.title} doesn't have published guides yet.`}
          </p>
        </div>
      }
    >
      <BreadcrumbJsonLd items={toBreadcrumbItems(breadcrumb, url)} />
      {children.length === 0 ? (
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

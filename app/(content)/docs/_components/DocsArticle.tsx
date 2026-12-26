import { nudgeStyles } from '@mue/ui/motion-styles';
import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

import { GitHubIcon } from '@/app/components/BrandIcons';
import { DocsShell } from '@/app/(content)/docs/_components/DocsShell';
import { CopyPage } from '@/app/(content)/_components/CopyPage';
import { CodeBlockCopy } from '@/app/(content)/docs/_components/CodeBlockCopy';
import { BlogProse } from '@/app/(content)/_components/BlogProse';
import { BreadcrumbJsonLd, TechArticleJsonLd } from '@/app/components/JsonLd';
import { buttonVariants } from '@/app/components/ui/Button';

import {
  docsAncestors,
  docsPages,
  docsSource,
  findDocsNode,
  getDocBySlug,
  type DocTreeNode,
  type LoadedDoc,
} from '@/app/lib/docs';
import { cn } from '@/app/lib/utils';
import { OG_DEFAULTS, SITE_URL, TWITTER_DEFAULTS } from '@/app/lib/constants/site';
import { markdownAlternate } from '@/app/lib/markdown';

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  hasMarkdown = false,
): Metadata {
  const url = `${SITE_URL}${path}`;
  const image = { url: `/og${path}`, width: 1200, height: 630, alt: title };

  return {
    title,
    description,
    alternates: { canonical: url, ...(hasMarkdown && markdownAlternate(path)) },
    openGraph: { ...OG_DEFAULTS, url, title, description, images: [image] },
    twitter: { ...TWITTER_DEFAULTS, title, description, images: [image] },
  };
}

export function docsMetadata(slug: string[]): Metadata {
  const node = findDocsNode(slug);
  const page = getDocBySlug(slug)?.frontmatter ?? node;
  if (!page) return { title: 'Documentation | Mue' };

  const topicCount = node?.children?.length ?? 0;
  const description =
    page.description ??
    (topicCount > 0
      ? `Explore ${topicCount} ${topicCount === 1 ? 'topic' : 'topics'} in ${page.title}.`
      : `Learn about ${page.title} in the Mue documentation.`);

  const section = docsAncestors(slug).at(-1)?.title;
  const title = section && section !== page.title ? `${page.title} – ${section}` : page.title;

  return pageMetadata(
    `/docs/${slug.join('/')}`,
    `${title} | Mue ${docsSource(slug).shortName}`,
    description,
    Boolean(getDocBySlug(slug)),
  );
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

export function docsBreadcrumb(slug: string[], title: string) {
  return [
    { label: 'Documentation', href: '/docs' },
    ...docsAncestors(slug).map((node) => ({ label: node.title, href: node.href })),
    { label: title },
  ];
}

type DocsArticleProps = {
  slug: string[];
  /** Shown between the page's heading and its text. */
  feature?: ReactNode;
  /** Replaces the list of pages on a section's own page. */
  sectionContent?: ReactNode;
};

export function DocsArticle({ slug, feature, sectionContent }: DocsArticleProps) {
  const doc = getDocBySlug(slug);
  if (doc) return <DocsArticleContent doc={doc} feature={feature} />;

  const section = findDocsNode(slug);
  if (!section) notFound();

  return <DocsSectionContent section={section} sectionContent={sectionContent} />;
}

type DocsArticleContentProps = Pick<DocsArticleProps, 'feature'> & { doc: LoadedDoc };

function DocsArticleContent({ doc, feature }: DocsArticleContentProps) {
  const { slug, frontmatter } = doc;
  const path = `/docs/${slug.join('/')}`;
  const url = `${SITE_URL}${path}`;
  const breadcrumb = docsBreadcrumb(slug, frontmatter.title);

  const index = docsPages.findIndex((page) => page.href === path);
  const previous = index > 0 ? docsPages[index - 1] : undefined;
  const next = index === -1 ? undefined : docsPages[index + 1];

  return (
    <DocsShell
      toc={doc.toc}
      breadcrumb={breadcrumb}
      header={
        <div className="max-w-2xl">
          <h1 className="font-display text-[2.5rem] text-balance md:text-5xl">
            {frontmatter.title}
          </h1>
          {frontmatter.description && (
            <p className="mt-4 text-base text-pretty text-muted-foreground md:text-lg">
              {frontmatter.description}
            </p>
          )}
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
            <CopyPage path={path} />
            <span className="plate-caption">{computeReadingTime(doc.wordCount)}</span>
          </div>
        </div>
      }
    >
      <TechArticleJsonLd
        headline={frontmatter.title}
        description={frontmatter.description}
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
            <PagerLink from={slug} node={previous} direction="previous" />
          ) : (
            <span className="hidden sm:block" />
          )}
          {next && <PagerLink from={slug} node={next} direction="next" />}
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
          href={docsSource(slug).repository}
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

type PagerLinkProps = { from: string[]; node: DocTreeNode; direction: 'previous' | 'next' };

function PagerLink({ from, node, direction }: PagerLinkProps) {
  const isNext = direction === 'next';
  const Icon = isNext ? ChevronRight : ChevronLeft;
  const section = docsAncestors(node.slug).at(-1);
  const newSection = section?.href !== docsAncestors(from).at(-1)?.href && section?.title;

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
        {newSection && ` · ${newSection}`}
        {isNext && <Icon className="size-3.5" />}
      </span>
      <span className="font-semibold transition-colors group-hover:text-brand-ink">
        {node.title}
      </span>
    </Link>
  );
}

type DocsSectionContentProps = Pick<DocsArticleProps, 'sectionContent'> & { section: DocTreeNode };

function DocsSectionContent({ section, sectionContent }: DocsSectionContentProps) {
  const breadcrumb = docsBreadcrumb(section.slug, section.title);
  const url = `${SITE_URL}${section.href}`;
  const children = section.children ?? [];

  return (
    <DocsShell
      breadcrumb={breadcrumb}
      header={
        <div className="max-w-2xl">
          <h1 className="font-display text-[2.5rem] text-balance md:text-5xl">{section.title}</h1>
          <p className="mt-4 text-base text-pretty text-muted-foreground md:text-lg">
            {section.description ??
              `${children.length} ${children.length === 1 ? 'page' : 'pages'} in this section.`}
          </p>
        </div>
      }
    >
      <BreadcrumbJsonLd items={toBreadcrumbItems(breadcrumb, url)} />
      {sectionContent ?? (
        <ul className="grid gap-4 md:grid-cols-2">
          {children.map((child) => {
            const { description } = child;
            const subtopics = child.children ?? [];

            return (
              <li key={child.slug.join('/')}>
                <Link
                  href={child.href as any}
                  className="group flex h-full flex-col rounded-xl bg-muted/60 p-5 transition-colors hover:bg-muted"
                >
                  <span className="flex items-center gap-2 font-semibold transition-colors group-hover:text-brand-ink">
                    {child.title}
                    <ArrowRight className={cn('size-4 text-brand-ink', nudgeStyles.forward)} />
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

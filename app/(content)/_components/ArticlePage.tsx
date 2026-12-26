import { nudgeStyles } from '@mue/ui/motion-styles';
import { cn } from '@/app/lib/utils';
import type { Metadata } from 'next';
import Link from 'next/link';

import { ArrowRight } from 'lucide-react';

import { CopyPage } from '@/app/(content)/_components/CopyPage';
import { BlogProse } from '@/app/(content)/_components/BlogProse';
import { ArticleJsonLd, BreadcrumbJsonLd } from '@/app/components/JsonLd';
import { Button } from '@/app/components/ui/Button';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/app/components/ui/Breadcrumb';

import {
  ARTICLE_SECTIONS,
  articlesIn,
  type Article,
  type ArticleSection,
} from '@/app/lib/articles';
import { OG_DEFAULTS, SITE_URL } from '@/app/lib/constants/site';
import { markdownAlternate } from '@/app/lib/markdown';
import { formatDate } from '@/app/lib/utils';

import './prose.css';

const REPORT_URL =
  'https://github.com/mue/website/issues/new?title=' +
  encodeURIComponent('Mistake on a comparison page');

/** Sections that make claims about other people's products. */
const NAMES_OTHERS: ArticleSection[] = ['alternatives', 'compare'];

export function articleMetadata({ title, description, path }: Article): Metadata {
  return {
    title: `${title} | Mue`,
    description,
    alternates: { canonical: path, ...markdownAlternate(path) },
    openGraph: { ...OG_DEFAULTS, type: 'article', title, description, url: path },
  };
}

export function ArticlePage({ article }: { article: Article }) {
  const { section, path, title, heading, description, date, checked, html, toc, image } = article;
  const { label } = ARTICLE_SECTIONS[section];
  const isIndex = path === `/${section}`;
  const more = articlesIn(section).filter((other) => other.path !== path);
  const headings = toc.filter(({ depth }) => depth === 2);

  const crumbs = [
    { name: 'Home', href: '/' },
    { name: label, href: `/${section}` },
    ...(isIndex ? [] : [{ name: heading, href: path }]),
  ];

  return (
    <article className="mx-auto w-full max-w-6xl px-6 pt-12 pb-24 sm:pt-16 sm:pb-32 lg:px-12">
      <ArticleJsonLd
        headline={title}
        description={description}
        url={`${SITE_URL}${path}`}
        datePublished={date}
        dateModified={checked}
        image={image}
      />
      <BreadcrumbJsonLd
        items={crumbs.map(({ name, href }, index) => ({
          position: index + 1,
          name,
          item: `${SITE_URL}${href}`,
        }))}
      />

      <header className="max-w-3xl">
        <Breadcrumb>
          <BreadcrumbList>
            {crumbs.slice(0, -1).map(({ name, href }) => (
              <BreadcrumbItem key={href}>
                <BreadcrumbLink asChild>
                  <Link href={href as any}>{name}</Link>
                </BreadcrumbLink>
                <BreadcrumbSeparator />
              </BreadcrumbItem>
            ))}
            <BreadcrumbItem>
              <BreadcrumbPage>{crumbs.at(-1)?.name}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <h1 className="mt-8 font-display text-[2.5rem] text-balance sm:text-6xl">{heading}</h1>
        <p className="mt-5 text-lg text-pretty text-muted-foreground">{description}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
          <CopyPage path={path} />
          <p className="plate-caption">
            Facts checked on <time dateTime={checked}>{formatDate(checked)}</time>
          </p>
        </div>
      </header>

      <div className="mt-12 gap-16 lg:grid lg:grid-cols-[minmax(0,1fr)_14rem]">
        <div className="min-w-0">
          <BlogProse html={html} className="docs-prose article-prose" />

          {NAMES_OTHERS.includes(section) && (
            <aside className="mt-12 rounded-xl bg-muted/60 p-6 text-[0.9375rem] text-muted-foreground">
              <h2 className="font-semibold text-foreground">Is something wrong?</h2>
              <p className="mt-1">
                Products change, and we can make mistakes.{' '}
                <a
                  href={REPORT_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-foreground underline underline-offset-4"
                >
                  Tell us on GitHub
                </a>{' '}
                or <ContactLink /> and we’ll correct it. Names belong to their owners. Mue has no
                connection to the other products on this page, and nobody paid to be here.
              </p>
            </aside>
          )}

          <section className="mt-12 flex flex-col gap-6 rounded-xl bg-muted/60 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h2 className="text-lg font-semibold">See if Mue is for you</h2>
              <p className="mt-1 text-[0.9375rem] text-muted-foreground">
                Free, open source and no account. Try it here before you add it.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <Button asChild>
                <Link href="/download">Download Mue</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/demo">Try the demo</Link>
              </Button>
            </div>
          </section>

          {more.length > 0 && !isIndex && (
            <nav aria-label={`More in ${label}`} className="mt-12">
              <h2 className="text-lg font-semibold">
                {section === 'compare' ? 'More comparisons' : 'More guides'}
              </h2>
              <ArticleList articles={more} />
            </nav>
          )}
        </div>

        {headings.length > 2 && (
          <nav
            aria-label="On this page"
            className="hidden lg:sticky lg:top-24 lg:block lg:self-start"
          >
            <p className="plate-caption">On this page</p>
            <ul className="mt-3 space-y-2 text-sm">
              {headings.map(({ id, title: text }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </article>
  );
}

function ContactLink() {
  return (
    <Link href="/contact" className="font-medium text-foreground underline underline-offset-4">
      contact us
    </Link>
  );
}

export function ArticleList({ articles }: { articles: Article[] }) {
  return (
    <ul className="mt-4 grid gap-4 sm:grid-cols-2">
      {articles.map(({ path, heading, description }) => (
        <li key={path}>
          <Link
            href={path as any}
            className="group flex h-full flex-col rounded-xl bg-muted/60 p-5 transition-colors hover:bg-muted"
          >
            <span className="flex items-center gap-2 font-semibold transition-colors group-hover:text-brand-ink">
              {heading}
              <ArrowRight className={cn('size-4 shrink-0 text-brand-ink', nudgeStyles.forward)} />
            </span>
            <span className="mt-1 text-[0.9375rem] text-muted-foreground">{description}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

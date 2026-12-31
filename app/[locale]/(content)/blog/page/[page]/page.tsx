import { nudgeStyles } from '@mue/ui/motion-styles';
import { cn } from '@/app/lib/utils';
import type { Metadata } from 'next';
import Link from 'next/link';

import { ArrowRight, ChevronLeft } from 'lucide-react';

import { BlogCard } from '@/app/[locale]/(content)/blog/_components/BlogCard';
import { BlogListHeader } from '@/app/[locale]/(content)/blog/_components/BlogListHeader';
import { buttonVariants } from '@/app/components/ui/Button';

import { SITE_URL } from '@/app/lib/constants/site';
import { getPage } from './posts';
import { inEnglish } from '@/app/lib/i18n/static-params';
import { generateStaticParams as getParams } from './posts';

export const generateStaticParams = inEnglish(getParams);

type BlogPageProps = { params: Promise<{ page: string }> };

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { pageNum } = await getPage((await params).page);
  const title = pageNum === 1 ? 'Blog | Mue' : `Page ${pageNum} | Blog | Mue`;
  const description =
    'Product updates, technical deep-dives, and thoughts on building mindful browser experiences.';
  const canonical = pageNum === 1 ? `${SITE_URL}/blog` : `${SITE_URL}/blog/page/${pageNum}`;

  return { title, description, alternates: { canonical } };
}

function adjacentPageUrls(pageNum: number, totalPages: number) {
  const prev =
    pageNum > 1
      ? pageNum - 1 === 1
        ? `${SITE_URL}/blog`
        : `${SITE_URL}/blog/page/${pageNum - 1}`
      : undefined;
  const next = pageNum < totalPages ? `${SITE_URL}/blog/page/${pageNum + 1}` : undefined;
  return { prev, next };
}

export default async function BlogPagePaginated({ params }: BlogPageProps) {
  const { pageNum, pagePosts, totalPages } = await getPage((await params).page);
  const { prev, next } = adjacentPageUrls(pageNum, totalPages);

  return (
    <div className="mx-auto max-w-6xl px-6 pt-16 pb-24 sm:pt-24 sm:pb-32">
      {prev && <link rel="prev" href={prev} />}
      {next && <link rel="next" href={next} />}
      <BlogListHeader
        title="Stories from the Mue community"
        description="Product updates, technical deep-dives, and thoughts on building mindful browser experiences."
      >
        <p className="plate-caption tabular">
          Page {pageNum} of {totalPages}
        </p>
      </BlogListHeader>

      <div className="mt-14 grid gap-x-8 gap-y-14 sm:mt-20 sm:grid-cols-2 lg:grid-cols-3">
        {pagePosts.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>

      <PaginationNav current={pageNum} total={totalPages} />
    </div>
  );
}

function PaginationNav({ current, total }: { current: number; total: number }) {
  if (total <= 1) return null;

  const prev = current > 1 ? current - 1 : null;
  const next = current < total ? current + 1 : null;

  return (
    <nav className="mt-24 flex items-center justify-between gap-4" aria-label="Pagination">
      {prev ? (
        <Link
          href={prev === 1 ? '/blog' : `/blog/page/${prev}`}
          className={buttonVariants({ variant: 'outline' })}
          rel="prev"
        >
          <ChevronLeft className="h-4 w-4" /> Newer posts
        </Link>
      ) : (
        <span />
      )}

      <span className="text-sm text-muted-foreground tabular">
        Page {current} of {total}
      </span>

      {next ? (
        <Link
          href={`/blog/page/${next}`}
          className={buttonVariants({ variant: 'outline' })}
          rel="next"
        >
          Older posts <ArrowRight className={cn('h-4 w-4', nudgeStyles.forward)} />
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}

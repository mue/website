import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { ArrowRight, ChevronLeft } from 'lucide-react';

import { BlogCard } from '@/components/blog/blog-card';
import { BlogListHeader } from '@/components/blog/blog-list-header';
import { buttonVariants } from '@/components/ui/button';

import { getAllBlogPosts } from '@/lib/blog';
import { SITE_URL } from '@/lib/constants/site';
import { cn } from '@/lib/utils';

const PAGE_SIZE = 9;

type BlogPageProps = { params: Promise<{ page: string }> };

async function getPage(page: string) {
  const pageNum = Math.max(1, Number(page) || 1);
  const posts = await getAllBlogPosts();
  const totalPages = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));
  if (pageNum > totalPages) notFound();

  const start = (pageNum - 1) * PAGE_SIZE;
  return { pageNum, pagePosts: posts.slice(start, start + PAGE_SIZE), totalPages };
}

export async function generateStaticParams() {
  const posts = await getAllBlogPosts();
  const totalPages = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));
  return Array.from({ length: totalPages }, (_, i) => ({ page: String(i + 1) }));
}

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
    <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
      {/* React hoists these into <head> */}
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
          className={cn(buttonVariants({ variant: 'ghost' }), 'gap-2 rounded-full bg-muted')}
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
          className={cn(buttonVariants({ variant: 'ghost' }), 'gap-2 rounded-full bg-muted')}
          rel="next"
        >
          Older posts <ArrowRight className="h-4 w-4" />
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}

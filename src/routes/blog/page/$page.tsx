import { createFileRoute, Link, notFound } from '@tanstack/react-router';

import { ArrowRight, ChevronLeft } from 'lucide-react';

import { BlogCard } from '@/components/blog/blog-card';
import { BlogListHeader } from '@/components/blog/blog-list-header';
import { buttonVariants } from '@/components/ui/button';

import { getAllBlogPosts } from '@/lib/blog';
import { SITE_URL } from '@/lib/constants/site';
import { cn } from '@/lib/utils';

const PAGE_SIZE = 9;

export const Route = createFileRoute('/blog/page/$page')({
  loader: async ({ params }) => {
    const pageNum = Math.max(1, Number(params.page) || 1);
    const posts = await getAllBlogPosts();
    const totalPages = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));
    if (pageNum > totalPages) throw notFound();

    const start = (pageNum - 1) * PAGE_SIZE;
    const pagePosts = posts.slice(start, start + PAGE_SIZE);

    return { pageNum, pagePosts, totalPages };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { pageNum, totalPages } = loaderData;
    const title = pageNum === 1 ? 'Blog | Mue' : `Page ${pageNum} | Blog | Mue`;
    const description =
      'Product updates, technical deep-dives, and thoughts on building mindful browser experiences.';
    const canonical = pageNum === 1 ? `${SITE_URL}/blog` : `${SITE_URL}/blog/page/${pageNum}`;
    const prev =
      pageNum > 1
        ? pageNum - 1 === 1
          ? `${SITE_URL}/blog`
          : `${SITE_URL}/blog/page/${pageNum - 1}`
        : undefined;
    const next = pageNum < totalPages ? `${SITE_URL}/blog/page/${pageNum + 1}` : undefined;

    return {
      meta: [{ title }, { name: 'description', content: description }],
      links: [
        { rel: 'canonical', href: canonical },
        ...(prev ? [{ rel: 'prev', href: prev }] : []),
        ...(next ? [{ rel: 'next', href: next }] : []),
      ],
    };
  },
  component: BlogPagePaginated,
});

function BlogPagePaginated() {
  const { pageNum, pagePosts, totalPages } = Route.useLoaderData();

  return (
    <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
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
          to={prev === 1 ? '/blog' : `/blog/page/${prev}`}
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
          to={`/blog/page/${next}`}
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

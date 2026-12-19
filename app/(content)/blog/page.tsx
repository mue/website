import type { Metadata } from 'next';
import { Suspense } from 'react';

import { BlogFilter } from '@/app/(content)/blog/_components/BlogFilter';

import { type BlogPostPreview, getAllBlogPosts } from '@/app/lib/blog';

const DESCRIPTION =
  'Product updates, technical deep-dives, and thoughts on building mindful browser experiences.';

export const metadata: Metadata = {
  alternates: { canonical: '/blog' },
  title: 'Blog | Mue',
  description: DESCRIPTION,
};

async function BlogList({
  posts,
  searchParams,
}: {
  posts: BlogPostPreview[];
  searchParams: Promise<{ filter?: string }>;
}) {
  const { filter } = await searchParams;
  return (
    <BlogFilter
      key={filter ?? 'all'}
      initialPosts={posts}
      initialFilter={filter}
      title="Updates from the Mue team"
      description="Release changelogs, feature explanations and announcements for the tab."
    />
  );
}

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) {
  const posts = await getAllBlogPosts();

  return (
    <div className="mx-auto max-w-6xl px-6 pt-16 pb-24 sm:pt-24 sm:pb-32">
      <Suspense
        fallback={
          <BlogFilter
            initialPosts={posts}
            title="Updates from the Mue team"
            description="Release changelogs, feature explanations and announcements for the tab."
          />
        }
      >
        <BlogList posts={posts} searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

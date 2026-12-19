import type { Metadata } from 'next';

import { BlogFilter } from '@/components/blog/blog-filter';

import { getAllBlogPosts } from '@/lib/blog';

const DESCRIPTION =
  'Product updates, technical deep-dives, and thoughts on building mindful browser experiences.';

export const metadata: Metadata = {
  title: 'Blog | Mue',
  description: DESCRIPTION,
  openGraph: { title: 'Blog | Mue', description: DESCRIPTION },
};

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) {
  const [posts, { filter }] = await Promise.all([getAllBlogPosts(), searchParams]);

  return (
    <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <BlogFilter
        key={filter ?? 'all'}
        initialPosts={posts}
        initialFilter={filter}
        title="Updates from the Mue team"
        description="Release changelogs, feature explanations and announcements for the tab."
      />
    </div>
  );
}

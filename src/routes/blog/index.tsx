import { createFileRoute } from '@tanstack/react-router';

import { BlogFilter } from '@/components/blog/blog-filter';

import { getAllBlogPosts } from '@/lib/blog';

export const Route = createFileRoute('/blog/')({
  validateSearch: (search: Record<string, unknown>) => ({
    filter: search.filter as string | undefined,
  }),
  loader: () => getAllBlogPosts(),
  head: () => ({
    meta: [
      { title: 'Blog | Mue' },
      {
        name: 'description',
        content:
          'Product updates, technical deep-dives, and thoughts on building mindful browser experiences.',
      },
      { property: 'og:title', content: 'Blog | Mue' },
      {
        property: 'og:description',
        content:
          'Product updates, technical deep-dives, and thoughts on building mindful browser experiences.',
      },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  const posts = Route.useLoaderData();
  const { filter } = Route.useSearch();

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

import { createFileRoute, Link, notFound } from '@tanstack/react-router';

import { ArrowLeft } from 'lucide-react';

import { BlogCard } from '@/components/blog/blog-card';
import { BlogListHeader } from '@/components/blog/blog-list-header';

import { getAllBlogPosts } from '@/lib/blog';
import { SITE_URL } from '@/lib/constants/site';

export const Route = createFileRoute('/blog/tag/$tag')({
  loader: async ({ params }) => {
    const posts = await getAllBlogPosts();
    const filtered = posts.filter(
      (p) => p.frontmatter.tags?.map((t) => t.toLowerCase()).includes(params.tag.toLowerCase()),
    );
    if (filtered.length === 0) throw notFound();
    return { filtered, tag: params.tag };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { tag } = loaderData;
    const readable = tag.replace(/-/g, ' ');
    const title = readable.charAt(0).toUpperCase() + readable.slice(1);
    const description = `Articles tagged with ${readable} on the Mue Blog.`;

    return {
      meta: [
        { title: `${title} | Mue Blog` },
        { name: 'description', content: description },
        { property: 'og:title', content: `${title} | Mue Blog` },
        { property: 'og:description', content: description },
      ],
      links: [{ rel: 'canonical', href: `${SITE_URL}/blog/tag/${tag}` }],
    };
  },
  component: TagPage,
});

function TagPage() {
  const { filtered, tag } = Route.useLoaderData();
  const readable = tag.replace(/-/g, ' ');

  return (
    <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <Link
        to="/blog"
        className="mb-10 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> All posts
      </Link>

      <BlogListHeader
        title={<>Posts tagged &ldquo;{readable}&rdquo;</>}
        description={`${filtered.length} post${filtered.length !== 1 ? 's' : ''} with this tag.`}
      />

      <div className="mt-14 grid gap-x-8 gap-y-14 sm:mt-20 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}

import { createFileRoute, notFound } from '@tanstack/react-router';

import { BlogArticle } from '@/components/blog/blog-article';

import { useEmbed } from '@/lib/embed-context';
import { getAllBlogPosts, getBlogPostBySlug } from '@/lib/blog';

export const Route = createFileRoute('/blog/changelog')({
  validateSearch: (search: Record<string, unknown>) => ({
    embed: search.embed as string | undefined,
  }),
  loader: async () => {
    const allPosts = await getAllBlogPosts();
    const releasePost = allPosts.find((post) => post.frontmatter.tags?.includes('release'));
    if (!releasePost) throw notFound();
    const post = await getBlogPostBySlug(releasePost.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: () => ({
    meta: [
      { title: 'Latest Changelog | Mue' },
      { name: 'description', content: 'View the latest release notes and updates for Mue.' },
      { property: 'og:title', content: 'Latest Changelog | Mue' },
      { property: 'og:description', content: 'View the latest release notes and updates for Mue.' },
    ],
  }),
  component: ChangelogPage,
});

function ChangelogPage() {
  const { post } = Route.useLoaderData();
  const { isEmbed } = useEmbed();

  return <BlogArticle post={post} isEmbed={isEmbed} proseClassName="blog-prose" />;
}

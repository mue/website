import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { EmbedAwareBlogArticle } from '@/app/(content)/blog/_components/BlogPostView';

import { getAllBlogPosts, getBlogPostBySlug } from '@/app/lib/blog';

const DESCRIPTION = 'View the latest release notes and updates for Mue.';

export const metadata: Metadata = {
  alternates: { canonical: '/blog/changelog' },
  title: 'What’s new in Mue: latest release notes | Mue',
  description: DESCRIPTION,
};

export default async function ChangelogPage() {
  const allPosts = await getAllBlogPosts();
  const releasePost = allPosts.find((post) => post.frontmatter.tags?.includes('release'));
  if (!releasePost) notFound();
  const post = await getBlogPostBySlug(releasePost.slug);
  if (!post) notFound();

  return <EmbedAwareBlogArticle post={post} proseClassName="blog-prose" />;
}

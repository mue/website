import { notFound } from 'next/navigation';

import { getAllBlogPosts, getBlogPostBySlug } from '@/app/lib/blog';
import { blogCover } from '@/app/lib/og/blog';
import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from '@/app/lib/og/card';
import { inEnglish } from '@/app/lib/i18n/static-params';

export const alt = 'Mue blog post';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const dynamicParams = false;

export const generateStaticParams = inEnglish(async () => {
  const posts = await getAllBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
});

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  const { title, date, author } = post.frontmatter;
  const published = new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return ogCard({
    label: 'Blog',
    title,
    description: author ? `${author} · ${published}` : published,
    path: '/blog',
    image: await blogCover(post),
  });
}

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { BlogPostView } from '@/components/blog/blog-post-view';
import { ArticleJsonLd, BreadcrumbJsonLd } from '@/components/json-ld';

import { getAllBlogPosts, getBlogPostBySlug } from '@/lib/blog';
import { SITE_URL } from '@/lib/constants/site';

type BlogPostPageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const posts = await getAllBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const post = await getBlogPostBySlug((await params).slug);
  if (!post) return {};

  const title = post.frontmatter.title;
  const description =
    post.excerpt || post.frontmatter.description || 'Read the latest from the Mue blog.';
  const url = `${SITE_URL}/blog/${post.slug}`;
  const image = post.frontmatter.image;
  const tags = post.frontmatter.tags || [];

  return {
    title,
    description,
    ...(tags.length ? { keywords: tags } : {}),
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      title,
      description,
      ...(image ? { images: [image] } : {}),
      ...(post.frontmatter.author ? { authors: [post.frontmatter.author] } : {}),
    },
    twitter: {
      card: image ? 'summary_large_image' : 'summary',
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}

function extractReadingMinutes(readingTime: string | undefined): string {
  if (!readingTime) return '5';
  const match = readingTime.match(/\d+/);
  return match ? match[0] : '5';
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const [post, allPosts] = await Promise.all([getBlogPostBySlug(slug), getAllBlogPosts()]);
  if (!post) notFound();

  return (
    <>
      <ArticleJsonLd
        headline={post.frontmatter.title}
        description={post.frontmatter.description || post.excerpt}
        url={`${SITE_URL}/blog/${post.slug}`}
        datePublished={post.frontmatter.date}
        dateModified={post.frontmatter.dateModified}
        author={post.frontmatter.author}
        image={post.frontmatter.image}
        keywords={post.frontmatter.tags}
        wordCount={post.wordCount}
        timeRequired={
          post.readingTime ? `PT${extractReadingMinutes(post.readingTime)}M` : undefined
        }
      />

      <BreadcrumbJsonLd
        items={[
          { position: 1, name: 'Home', item: `${SITE_URL}/` },
          { position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
          { position: 3, name: post.frontmatter.title, item: `${SITE_URL}/blog/${post.slug}` },
        ]}
      />

      <BlogPostView post={post} allPosts={allPosts} />
    </>
  );
}

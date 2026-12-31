import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { BlogPostView } from '@/app/[locale]/(content)/blog/_components/BlogPostView';
import { ArticleJsonLd, BreadcrumbJsonLd } from '@/app/components/JsonLd';

import { getAllBlogPosts, getBlogPostBySlug } from '@/app/lib/blog';
import { OG_DEFAULTS, SITE_URL } from '@/app/lib/constants/site';
import { markdownAlternate } from '@/app/lib/markdown';
import { inEnglish } from '@/app/lib/i18n/static-params';

type BlogPostPageProps = { params: Promise<{ slug: string }> };

export const generateStaticParams = inEnglish(async () => {
  const posts = await getAllBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
});

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const post = await getBlogPostBySlug((await params).slug);
  if (!post) return {};

  const { title: name } = post.frontmatter;
  const release = /^Version ([\d.]+)/.exec(name)?.[1];
  const title = release ? `Mue ${release} release notes` : name;
  const description =
    post.excerpt || post.frontmatter.description || 'Read the latest from the Mue blog.';
  const url = `${SITE_URL}/blog/${post.slug}`;
  const tags = post.frontmatter.tags || [];

  return {
    title: `${title} | Mue Blog`,
    description,
    ...(tags.length ? { keywords: tags } : {}),
    alternates: { canonical: url, ...markdownAlternate(`/blog/${post.slug}`) },
    openGraph: {
      ...OG_DEFAULTS,
      type: 'article',
      url,
      title,
      description,
      ...(post.frontmatter.author ? { authors: [post.frontmatter.author] } : {}),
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

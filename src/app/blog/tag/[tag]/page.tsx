import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { ArrowLeft } from 'lucide-react';

import { BlogCard } from '@/components/blog/blog-card';
import { BlogListHeader } from '@/components/blog/blog-list-header';

import { getAllBlogPosts } from '@/lib/blog';
import { SITE_URL } from '@/lib/constants/site';

type TagPageProps = { params: Promise<{ tag: string }> };

async function getTaggedPosts(tag: string) {
  const posts = await getAllBlogPosts();
  return posts.filter((p) =>
    p.frontmatter.tags?.map((t) => t.toLowerCase()).includes(tag.toLowerCase()),
  );
}

export async function generateStaticParams() {
  const posts = await getAllBlogPosts();
  const tags = new Set(posts.flatMap((p) => p.frontmatter.tags ?? []).map((t) => t.toLowerCase()));
  return [...tags].map((tag) => ({ tag }));
}

export async function generateMetadata({ params }: TagPageProps): Promise<Metadata> {
  const { tag } = await params;
  const readable = tag.replace(/-/g, ' ');
  const title = readable.charAt(0).toUpperCase() + readable.slice(1);
  const description = `Articles tagged with ${readable} on the Mue Blog.`;
  return {
    title: `${title} | Mue Blog`,
    description,
    openGraph: { title: `${title} | Mue Blog`, description },
    alternates: { canonical: `${SITE_URL}/blog/tag/${tag}` },
  };
}

export default async function TagPage({ params }: TagPageProps) {
  const { tag } = await params;
  const filtered = await getTaggedPosts(tag);
  if (filtered.length === 0) notFound();
  const readable = tag.replace(/-/g, ' ');

  return (
    <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <Link
        href="/blog"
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

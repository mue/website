import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { ArrowLeft } from 'lucide-react';

import { BlogCard } from '@/app/[locale]/(content)/blog/_components/BlogCard';
import { BlogListHeader } from '@/app/[locale]/(content)/blog/_components/BlogListHeader';

import { SITE_URL } from '@/app/lib/constants/site';
import { getTaggedPosts } from './posts';
import { inEnglish } from '@/app/lib/i18n/static-params';
import { generateStaticParams as getParams } from './posts';

export const generateStaticParams = inEnglish(getParams);

type TagPageProps = { params: Promise<{ tag: string }> };

export async function generateMetadata({ params }: TagPageProps): Promise<Metadata> {
  const { tag } = await params;
  const readable = tag.replace(/-/g, ' ');
  const title = readable.charAt(0).toUpperCase() + readable.slice(1);
  const description = `Articles tagged with ${readable} on the Mue Blog.`;

  return {
    title: `${title} | Mue Blog`,
    description,
    alternates: { canonical: `${SITE_URL}/blog/tag/${tag}` },
    robots: { index: false, follow: true },
  };
}

export default async function TagPage({ params }: TagPageProps) {
  const { tag } = await params;
  const filtered = await getTaggedPosts(tag);
  if (filtered.length === 0) notFound();

  const readable = tag.replace(/-/g, ' ');

  return (
    <div className="mx-auto max-w-6xl px-6 pt-16 pb-24 sm:pt-24 sm:pb-32">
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

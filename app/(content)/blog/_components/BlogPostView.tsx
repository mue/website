'use client';

import type { ComponentProps } from 'react';
import Link from 'next/link';

import { ArrowLeft, ArrowRight } from 'lucide-react';

import { BlogArticle } from '@/app/(content)/blog/_components/BlogArticle';
import { BlogCover } from '@/app/(content)/blog/_components/BlogCover';
import { buttonVariants } from '@/app/components/ui/Button';
import Logo from '@/app/components/Logo';

import { useEmbed } from '@/app/lib/embed-context';
import type { BlogPost, BlogPostPreview } from '@/app/lib/blog';
import { cn } from '@/app/lib/utils';

/** The post body, laid out for the site or, inside the extension, for the embed. */
export function BlogPostView({ post, allPosts }: { post: BlogPost; allPosts: BlogPostPreview[] }) {
  const { isEmbed } = useEmbed();

  const currentIndex = allPosts.findIndex((p) => p.slug === post.slug);
  const previousPost = currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null;
  const nextPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;

  return (
    <>
      <BlogArticle post={post} isEmbed={isEmbed} proseClassName="blog-prose" linkTags={!isEmbed}>
        {(previousPost || nextPost) && (
          <nav
            aria-label="More posts"
            className={cn('mt-20 grid gap-3', previousPost && nextPost && 'sm:grid-cols-2')}
          >
            {previousPost && <AdjacentPost post={previousPost} direction="previous" />}
            {nextPost && <AdjacentPost post={nextPost} direction="next" />}
          </nav>
        )}

        {!isEmbed && (
          <aside className="mt-3 flex flex-col gap-6 rounded-2xl bg-muted p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div className="flex items-center gap-5">
              <Logo width={48} height={48} className="h-12 w-12 shrink-0" aria-hidden />
              <div>
                <h2 className="text-xl font-bold text-foreground">Enjoying Mue?</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Join thousands of mindful makers and add Mue to your browser today.
                </p>
              </div>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <a
                href="https://chromewebstore.google.com/detail/mue/jfaidnnckeinloipodbgfjjmipgjnllo"
                target="_blank"
                rel="noreferrer"
                className={cn(buttonVariants(), 'gap-2')}
              >
                Add to Chrome
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/docs/introduction"
                className={cn(
                  buttonVariants({ variant: 'ghost' }),
                  'bg-background hover:bg-background/70',
                )}
              >
                View docs
              </Link>
            </div>
          </aside>
        )}
      </BlogArticle>
    </>
  );
}

function AdjacentPost({
  post,
  direction,
}: {
  post: BlogPostPreview;
  direction: 'previous' | 'next';
}) {
  const isNext = direction === 'next';

  return (
    <Link
      href={`/blog/${post.slug}`}
      className={cn(
        'group flex items-center gap-4 rounded-2xl bg-muted p-3 pr-5 transition-colors hover:bg-foreground/[0.08] sm:p-4',
        isNext && 'sm:flex-row-reverse sm:text-right',
      )}
    >
      <BlogCover
        title={post.frontmatter.title}
        image={post.frontmatter.image}
        placeholder={post.frontmatter.imagePlaceholder}
        sizes="96px"
        className="aspect-[4/3] w-20 shrink-0 sm:w-24 [&_img]:transition-transform [&_img]:duration-500 group-hover:[&_img]:scale-105"
      />
      <span className="min-w-0">
        <span
          className={cn(
            'flex items-center gap-1.5 text-xs font-medium text-muted-foreground',
            isNext && 'sm:justify-end',
          )}
        >
          {isNext ? (
            <>
              Newer post{' '}
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </>
          ) : (
            <>
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />{' '}
              Older post
            </>
          )}
        </span>
        <span className="mt-1 line-clamp-2 block font-semibold leading-snug text-foreground transition-colors group-hover:text-brand-ink">
          {post.frontmatter.title}
        </span>
      </span>
    </Link>
  );
}

/** BlogArticle with the embed flag read from the page URL, for server pages that can't read it. */
export function EmbedAwareBlogArticle(props: Omit<ComponentProps<typeof BlogArticle>, 'isEmbed'>) {
  const { isEmbed } = useEmbed();
  return <BlogArticle {...props} isEmbed={isEmbed} />;
}

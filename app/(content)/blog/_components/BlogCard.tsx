import Link from 'next/link';

import { ArrowRight } from 'lucide-react';

import { BlogCover } from '@/app/(content)/blog/_components/BlogCover';

import { cn, formatDate } from '@/app/lib/utils';

export interface BlogCardPostLike {
  slug: string;
  excerpt?: string;
  readingTime?: string;
  frontmatter: {
    title: string;
    date: string;
    author?: string;
    image?: string;
    tags?: string[];
    imagePlaceholder?: string;
  };
}

interface BlogCardProps {
  post: BlogCardPostLike;
  sizes?: string;
  className?: string;
}

const coverMotion =
  'transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] group-focus-within:scale-[1.03]';

/** Grid entry: the cover leads, the headline and a two-line excerpt follow, meta closes. */
export function BlogCard({ post, sizes, className }: BlogCardProps) {
  const { frontmatter } = post;

  return (
    <article
      itemScope
      itemType="https://schema.org/Article"
      className={cn('group relative flex flex-col', className)}
    >
      <BlogCover
        title={frontmatter.title}
        image={frontmatter.image}
        placeholder={frontmatter.imagePlaceholder}
        sizes={sizes || '(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw'}
        className="aspect-[16/10]"
        imageClassName={coverMotion}
      />

      <h2
        className="mt-5 text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-brand-ink"
        itemProp="headline"
      >
        <Link
          href={`/blog/${post.slug}`}
          className="outline-none after:absolute after:inset-0 after:rounded-md focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-ring"
        >
          {frontmatter.title}
        </Link>
      </h2>

      {post.excerpt && (
        <p
          className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground"
          itemProp="description"
        >
          {post.excerpt}
        </p>
      )}

      <PostMeta post={post} className="mt-4" />
    </article>
  );
}

/** The newest post, set large: cover on one side, the story on the other. */
export function BlogLeadCard({ post }: { post: BlogCardPostLike }) {
  const { frontmatter } = post;

  return (
    <article
      itemScope
      itemType="https://schema.org/Article"
      className="group relative grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
    >
      <BlogCover
        title={frontmatter.title}
        image={frontmatter.image}
        placeholder={frontmatter.imagePlaceholder}
        priority
        sizes="(min-width: 1024px) 680px, 100vw"
        className="aspect-[16/10] lg:col-span-7"
        imageClassName={cn('animate-cover-settle', coverMotion)}
      />

      <div className="lg:col-span-5">
        <PostMeta post={post} />

        <h2
          className="font-display mt-4 text-[2.25rem] text-foreground transition-colors group-hover:text-brand-ink sm:text-5xl"
          itemProp="headline"
        >
          <Link
            href={`/blog/${post.slug}`}
            className="outline-none after:absolute after:inset-0 after:rounded-md focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-ring"
          >
            {frontmatter.title}
          </Link>
        </h2>

        {post.excerpt && (
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground" itemProp="description">
            {post.excerpt}
          </p>
        )}

        <div className="mt-8 flex items-center justify-between gap-4 text-sm">
          {frontmatter.author ? (
            <span
              className="font-medium text-foreground"
              itemProp="author"
              itemScope
              itemType="https://schema.org/Person"
            >
              By <span itemProp="name">{frontmatter.author}</span>
            </span>
          ) : (
            <span />
          )}
          <span className="flex items-center gap-1.5 font-medium text-brand-ink">
            Read the post
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden
            />
          </span>
        </div>
      </div>
    </article>
  );
}

function PostMeta({ post, className }: { post: BlogCardPostLike; className?: string }) {
  return (
    <p className={cn('plate-caption flex flex-wrap items-center gap-x-2 tabular', className)}>
      <time itemProp="datePublished" dateTime={post.frontmatter.date}>
        {formatDate(post.frontmatter.date)}
      </time>
      {post.readingTime && (
        <>
          <span aria-hidden className="text-muted-foreground/50">
            &middot;
          </span>
          <span>{post.readingTime}</span>
        </>
      )}
    </p>
  );
}

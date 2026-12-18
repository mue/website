import type { ReactNode } from 'react';

import { Link } from '@tanstack/react-router';

import { ArrowLeft } from 'lucide-react';

import { BlogCover } from '@/components/blog/blog-cover';
import { BlogContentLightbox } from '@/components/blog/blog-content-lightbox';
import { BlogProse } from '@/components/blog/blog-prose';

import type { BlogPost } from '@/lib/blog';
import { formatDate } from '@/lib/utils';

interface BlogArticleProps {
  post: BlogPost;
  isEmbed: boolean;
  proseClassName: 'blog-prose' | 'docs-prose';
  /** Link tags to the blog's filtered index. */
  linkTags?: boolean;
  children?: ReactNode;
}

/**
 * A post set for reading: a narrow headline column, a cover that runs wider than the text,
 * then the body at a 68ch measure. In the extension's embed the cover and site links drop away.
 */
export function BlogArticle({
  post,
  isEmbed,
  proseClassName,
  linkTags = false,
  children,
}: BlogArticleProps) {
  const { frontmatter } = post;
  const hasUpdate = frontmatter.dateModified && frontmatter.dateModified !== frontmatter.date;
  const tags = frontmatter.tags ?? [];

  return (
    <article className={isEmbed ? 'pb-16' : 'pb-24 sm:pb-32'}>
      <header className={`mx-auto max-w-3xl px-6 ${isEmbed ? 'pt-10' : 'pt-16 sm:pt-24'}`}>
        {!isEmbed && (
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> All posts
          </Link>
        )}

        {tags.length > 0 && (
          <ul className={`flex flex-wrap gap-2 ${isEmbed ? '' : 'mt-10'}`}>
            {tags.map((tag) => (
              <li key={tag}>
                {linkTags ? (
                  <Link
                    to="/blog"
                    search={{ filter: tag.toLowerCase() }}
                    className="inline-flex rounded-full bg-muted px-3 py-1 text-xs font-medium capitalize text-muted-foreground transition-colors hover:bg-foreground hover:text-background"
                  >
                    {tag}
                  </Link>
                ) : (
                  <span className="inline-flex rounded-full bg-muted px-3 py-1 text-xs font-medium capitalize text-muted-foreground">
                    {tag}
                  </span>
                )}
              </li>
            ))}
          </ul>
        )}

        <h1 className="font-display mt-6 text-balance text-[2.75rem] text-foreground sm:text-6xl lg:text-7xl">
          {frontmatter.title}
        </h1>

        {frontmatter.description && (
          <p className="mt-6 text-pretty text-xl leading-snug text-muted-foreground sm:text-2xl">
            {frontmatter.description}
          </p>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
          {frontmatter.author && (
            <>
              <span className="font-medium text-foreground">By {frontmatter.author}</span>
              <Dot />
            </>
          )}
          <time dateTime={frontmatter.date}>{formatDate(frontmatter.date)}</time>
          {post.readingTime && (
            <>
              <Dot />
              <span>{post.readingTime}</span>
            </>
          )}
          {hasUpdate && (
            <>
              <Dot />
              <span>
                Updated{' '}
                <time dateTime={frontmatter.dateModified}>
                  {formatDate(frontmatter.dateModified!)}
                </time>
              </span>
            </>
          )}
        </div>
      </header>

      {!isEmbed && (
        <div className="mx-auto mt-10 max-w-3xl px-6 sm:mt-12">
          <BlogCover
            title={frontmatter.title}
            image={frontmatter.image}
            placeholder={frontmatter.imagePlaceholder}
            priority
            sizes="(min-width: 768px) 720px, 100vw"
            className="aspect-[16/9]"
            imageClassName="animate-cover-settle"
          />
        </div>
      )}

      <div className={`mx-auto max-w-3xl px-6 ${isEmbed ? 'mt-10' : 'mt-12'}`}>
        <BlogProse html={post.content} className={proseClassName} />
        <BlogContentLightbox contentHtml={post.content} />
      </div>

      {children && <div className="mx-auto max-w-3xl px-6">{children}</div>}
    </article>
  );
}

function Dot() {
  return (
    <span aria-hidden className="text-muted-foreground/50">
      &middot;
    </span>
  );
}

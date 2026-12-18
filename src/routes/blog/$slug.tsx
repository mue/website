import { createFileRoute, Link, notFound } from '@tanstack/react-router';

import { ArrowLeft, ArrowRight } from 'lucide-react';

import { BlogArticle } from '@/components/blog/blog-article';
import { BlogCover } from '@/components/blog/blog-cover';
import { buttonVariants } from '@/components/ui/button';
import { ArticleJsonLd as ArticleJsonLdComponent, BreadcrumbJsonLd } from '@/components/json-ld';
import Logo from '@/components/logo';

import { useEmbed } from '@/lib/embed-context';
import { getAllBlogPosts, getBlogPostBySlug, type BlogPostPreview } from '@/lib/blog';
import { SITE_URL } from '@/lib/constants/site';
import { cn } from '@/lib/utils';

export const Route = createFileRoute('/blog/$slug')({
  validateSearch: (search: Record<string, unknown>) => ({
    embed: search.embed as string | undefined,
  }),
  loader: async ({ params }) => {
    const [post, allPosts] = await Promise.all([getBlogPostBySlug(params.slug), getAllBlogPosts()]);
    if (!post) throw notFound();
    return { post, allPosts };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { post } = loaderData;
    const title = post.frontmatter.title;
    const description =
      post.excerpt || post.frontmatter.description || 'Read the latest from the Mue blog.';
    const url = `${SITE_URL}/blog/${post.slug}`;
    const image = post.frontmatter.image;
    const tags = post.frontmatter.tags || [];

    return {
      meta: [
        { title },
        { name: 'description', content: description },
        { property: 'og:type', content: 'article' },
        { property: 'og:url', content: url },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        ...(image ? [{ property: 'og:image', content: image }] : []),
        ...(post.frontmatter.author
          ? [{ property: 'article:author', content: post.frontmatter.author }]
          : []),
        { name: 'twitter:card', content: image ? 'summary_large_image' : 'summary' },
        { name: 'twitter:title', content: title },
        { name: 'twitter:description', content: description },
        ...(image ? [{ name: 'twitter:image', content: image }] : []),
        ...(tags.length ? [{ name: 'keywords', content: tags.join(', ') }] : []),
      ],
      links: [{ rel: 'canonical', href: url }],
    };
  },
  component: BlogPostPage,
});

function extractReadingMinutes(readingTime: string | undefined): string {
  if (!readingTime) return '5';
  const match = readingTime.match(/\d+/);
  return match ? match[0] : '5';
}

function BlogPostPage() {
  const { post, allPosts } = Route.useLoaderData();
  const { isEmbed } = useEmbed();

  const currentIndex = allPosts.findIndex((p) => p.slug === post.slug);
  const previousPost = currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null;
  const nextPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;

  return (
    <>
      <ArticleJsonLdComponent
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
                to="/docs/introduction"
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
      to={`/blog/${post.slug}`}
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

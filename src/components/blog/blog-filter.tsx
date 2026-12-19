'use client';

import { useState, useMemo, type ReactNode } from 'react';

import { Search, X } from 'lucide-react';

import { BlogCard, BlogLeadCard } from '@/components/blog/blog-card';
import { BlogListHeader } from '@/components/blog/blog-list-header';
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from '@/components/ui/select';

import { cn } from '@/lib/utils';
import type { BlogPostPreview } from '@/lib/blog';

interface BlogFilterProps {
  initialPosts: BlogPostPreview[];
  initialFilter?: string;
  title: ReactNode;
  description: ReactNode;
}

const FILTER_TAGS = [
  { label: 'All', value: 'all' },
  { label: 'Announcements', value: 'announcement' },
  { label: 'Releases', value: 'release' },
  { label: 'Updates', value: 'update' },
  { label: 'Tutorials', value: 'tutorial' },
  { label: 'Features', value: 'features' },
  { label: 'Documentation', value: 'documentation' },
  { label: 'Website', value: 'website' },
];

const hasTag = (post: BlogPostPreview, tag: string) =>
  post.frontmatter.tags?.some((t) => t.toLowerCase() === tag) ?? false;

export function BlogFilter({ initialPosts, initialFilter, title, description }: BlogFilterProps) {
  const validFilter = FILTER_TAGS.some((t) => t.value === initialFilter) ? initialFilter! : 'all';
  const [filter, setFilter] = useState<string>(validFilter);
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Only offer tags that have posts behind them.
  const tags = useMemo(
    () =>
      FILTER_TAGS.map((tag) => ({
        ...tag,
        count:
          tag.value === 'all'
            ? initialPosts.length
            : initialPosts.filter((p) => hasTag(p, tag.value)).length,
      })).filter((tag) => tag.count > 0 || tag.value === filter),
    [initialPosts, filter],
  );

  const filtered = useMemo(() => {
    let list = initialPosts;

    if (filter !== 'all') {
      list = list.filter((p) => hasTag(p, filter));
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.frontmatter.title.toLowerCase().includes(query) ||
          p.excerpt?.toLowerCase().includes(query) ||
          p.frontmatter.author?.toLowerCase().includes(query),
      );
    }

    return [...list].sort((a, b) => {
      const da = new Date(a.frontmatter.date).getTime();
      const db = new Date(b.frontmatter.date).getTime();
      return sortOrder === 'newest' ? db - da : da - db;
    });
  }, [filter, initialPosts, sortOrder, searchQuery]);

  // The newest post leads only on the unfiltered, newest-first view.
  const isBrowsing = filter === 'all' && !searchQuery.trim() && sortOrder === 'newest';
  const [lead, ...rest] = filtered;
  const gridPosts = isBrowsing ? rest : filtered;

  const reset = () => {
    setFilter('all');
    setSearchQuery('');
  };

  return (
    <div className="flex flex-col">
      <BlogListHeader title={title} description={description}>
        <div className="flex w-full gap-3 lg:w-auto">
          <div className="relative min-w-0 flex-1 lg:w-72 lg:flex-none">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              aria-label="Search posts"
              placeholder="Search posts"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-11 w-full rounded-full bg-muted pl-10 pr-10 text-sm text-foreground transition-shadow placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring [&::-webkit-search-cancel-button]:hidden"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <Select value={sortOrder} onValueChange={(v) => setSortOrder(v as 'newest' | 'oldest')}>
            <SelectTrigger
              className="h-11! min-w-[9rem] shrink-0 rounded-full border-0 bg-muted px-4 shadow-none dark:bg-muted dark:hover:bg-muted"
              aria-label="Sort posts"
            >
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="newest">Newest first</SelectItem>
              <SelectItem value="oldest">Oldest first</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </BlogListHeader>

      <div className="mt-10 flex items-center justify-between gap-6">
        <div className="-mx-6 flex min-w-0 gap-2 overflow-x-auto px-6 md:mx-0 md:flex-wrap md:px-0">
          {tags.map((tag) => {
            const active = filter === tag.value;
            return (
              <button
                key={tag.value}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(tag.value)}
                className={cn(
                  'flex shrink-0 cursor-pointer items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors',
                  active
                    ? 'bg-foreground text-background'
                    : 'bg-muted text-muted-foreground hover:text-foreground',
                )}
              >
                {tag.label}
                <span className={cn('tabular text-xs', active ? 'opacity-70' : 'opacity-60')}>
                  {tag.count}
                </span>
              </button>
            );
          })}
        </div>

        <span className="shrink-0 text-sm text-muted-foreground" aria-live="polite">
          {isBrowsing ? null : `${filtered.length} post${filtered.length === 1 ? '' : 's'}`}
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center py-24 text-center">
          <p className="text-lg font-semibold text-foreground">
            {searchQuery.trim()
              ? `Nothing matches “${searchQuery.trim()}”`
              : 'No posts with this tag yet'}
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Try another search, or browse every post.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-6 cursor-pointer rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-85"
          >
            Show all posts
          </button>
        </div>
      ) : (
        <>
          {isBrowsing && lead && (
            <div className="mt-10 rounded-2xl bg-muted p-5 sm:p-8 lg:p-10">
              <BlogLeadCard post={lead} />
            </div>
          )}

          {gridPosts.length > 0 && (
            <div className="grid gap-x-8 gap-y-14 pt-14 sm:grid-cols-2 sm:pt-20 lg:grid-cols-3">
              {gridPosts.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

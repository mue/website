import { type ContentEntry, contentFiles } from '@/app/lib/content.generated';

const blogFiles = Object.fromEntries(
  Object.entries(contentFiles).filter(([path]) => path.startsWith('/content/blog/')),
);

export type BlogFrontmatter = {
  title: string;
  date: string;
  author?: string;
  description?: string;
  image?: string;
  tags?: string[];
  dateModified?: string;
  imagePlaceholder?: string;
};

export type BlogPost = {
  slug: string;
  frontmatter: BlogFrontmatter;
  content: string;
  excerpt?: string;
  readingTime?: string;
  wordCount?: number;
};

export type BlogPostPreview = {
  slug: string;
  frontmatter: BlogFrontmatter;
  excerpt?: string;
  readingTime?: string;
  wordCount?: number;
};

/** Card and article fields shared by the list and the post page. */
function summarise(entry: ContentEntry) {
  const frontmatter = entry.data as BlogFrontmatter;
  const excerpt =
    frontmatter.description || entry.firstParagraph.replace(/[#*`]/g, '').trim().slice(0, 200);
  const readingTime = `${Math.max(1, Math.round(entry.wordCount / 180))} min read`;
  return { frontmatter, excerpt, wordCount: entry.wordCount, readingTime };
}

const slugOf = (filePath: string) =>
  filePath
    .split('/')
    .pop()!
    .replace(/\.(mdx|md)$/i, '');

export async function getAllBlogPosts(): Promise<BlogPostPreview[]> {
  const posts: BlogPostPreview[] = Object.entries(blogFiles).map(([filePath, entry]) => ({
    slug: slugOf(filePath),
    ...summarise(entry),
  }));

  return posts.sort(
    (a, b) => new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime(),
  );
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  const entry = Object.entries(blogFiles).find(
    ([path]) => path.endsWith(`/${slug}.md`) || path.endsWith(`/${slug}.mdx`),
  );
  if (!entry) return null;

  const { frontmatter, ...rest } = summarise(entry[1]);
  return { slug, frontmatter, content: entry[1].html, ...rest };
}

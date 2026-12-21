import { getAllBlogPosts } from '@/app/lib/blog';
import { blogCover } from '@/app/lib/og/blog';
import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from '@/app/lib/og/card';

export const alt = 'Mue changelog';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const release = (await getAllBlogPosts()).find((post) =>
    post.frontmatter.tags?.includes('release'),
  );

  return ogCard({
    image: await blogCover(release),
    label: 'Changelog',
    title: "What's new in Mue",
    description: release?.frontmatter.title,
    path: '/blog/changelog',
  });
}

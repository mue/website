import { getAllBlogPosts } from '@/app/lib/blog';
import { blogCover } from '@/app/lib/og/blog';
import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from '@/app/lib/og/card';
import { inEnglish } from '@/app/lib/i18n/static-params';

export const alt = 'The Mue blog';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const generateStaticParams = inEnglish();

export default async function Image() {
  const [latest] = await getAllBlogPosts();

  return ogCard({
    image: await blogCover(latest),
    label: 'Blog',
    title: 'News and updates',
    description: latest?.frontmatter.title,
    path: '/blog',
  });
}

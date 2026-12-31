import { blogCover } from '@/app/lib/og/blog';
import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from '@/app/lib/og/card';
import { getTaggedPosts } from './posts';
import { inEnglish } from '@/app/lib/i18n/static-params';
import { generateStaticParams as getParams } from './posts';

export const generateStaticParams = inEnglish(getParams);
export const dynamicParams = false;
export const alt = 'Posts from the Mue blog';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image({ params }: { params: Promise<{ tag: string }> }) {
  const { tag } = await params;
  const [latest] = await getTaggedPosts(tag);
  return ogCard({
    image: await blogCover(latest),
    label: 'Blog',
    title: `Posts tagged “${tag.replace(/-/g, ' ')}”`,
    description: latest?.frontmatter.title,
    path: '/blog',
  });
}

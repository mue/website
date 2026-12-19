import { notFound } from 'next/navigation';
import { blogCover } from '@/app/lib/og/blog';
import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from '@/app/lib/og/card';
import { getPage } from './posts';

export { generateStaticParams } from './posts';
export const alt = 'Posts from the Mue blog';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image({ params }: { params: Promise<{ page: string }> }) {
  const { pageNum, pagePosts } = await getPage((await params).page);
  if (!pagePosts.length) notFound();
  return ogCard({
    image: await blogCover(pagePosts[0]),
    label: `Blog · Page ${pageNum}`,
    title: 'News and updates',
    description: pagePosts[0]?.frontmatter.title,
    path: '/blog',
  });
}

import { notFound } from 'next/navigation';
import { getAllBlogPosts } from '@/app/lib/blog';

const PAGE_SIZE = 9;

export async function getPage(page: string) {
  const pageNum = Math.max(1, Number(page) || 1);
  const posts = await getAllBlogPosts();
  const totalPages = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));
  if (pageNum > totalPages) notFound();

  const start = (pageNum - 1) * PAGE_SIZE;
  return { pageNum, pagePosts: posts.slice(start, start + PAGE_SIZE), totalPages };
}

export async function generateStaticParams() {
  const posts = await getAllBlogPosts();
  const totalPages = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));

  return Array.from({ length: totalPages }, (_, i) => ({ page: String(i + 1) }));
}

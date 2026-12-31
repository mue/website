import { getAllBlogPosts } from '@/app/lib/blog';

export async function getTaggedPosts(tag: string) {
  const posts = await getAllBlogPosts();

  return posts.filter((p) =>
    p.frontmatter.tags?.map((t) => t.toLowerCase()).includes(tag.toLowerCase()),
  );
}

export async function generateStaticParams() {
  const posts = await getAllBlogPosts();
  const tags = new Set(posts.flatMap((p) => p.frontmatter.tags ?? []).map((t) => t.toLowerCase()));

  return [...tags].map((tag) => ({ tag }));
}

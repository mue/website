import type { BlogPostPreview } from '@/app/lib/blog';
import { localImage } from './local';

export async function blogCover(post?: BlogPostPreview) {
  if (!post) return;

  return localImage(`/blog/${post.slug}`);
}

import type { BlogPostPreview } from '@/app/lib/blog';
import { localImage } from './local';

// Prepared by generate-content.mjs. Blog images are prerendered before deployment.
export async function blogCover(post?: BlogPostPreview) {
  if (!post) return;
  return localImage(`/blog/${post.slug}`);
}

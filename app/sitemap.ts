import type { MetadataRoute } from 'next';

import { getAllBlogPosts } from '@/app/lib/blog';
import { getMarketplaceItems, getItemCategory } from '@/app/lib/marketplace';
import { getAllDocsMeta } from '@/app/lib/docs';
import { SITE_URL } from '@/app/lib/constants/site';

const staticRoutes = [
  '/',
  '/blog',
  '/docs',
  '/marketplace',
  '/marketplace/collections',
  '/marketplace/authors',
  '/showcase',
  '/download',
  '/demo',
  '/branding',
  '/contact',
  '/privacy',
  '/license',
];

// marketplace items come live from the API
export const dynamic = 'force-dynamic';

const absolute = (path: string) => (path.startsWith('http') ? path : `${SITE_URL}${path}`);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, items, docsMeta] = await Promise.all([
    getAllBlogPosts(),
    getMarketplaceItems(),
    getAllDocsMeta(),
  ]);

  return [
    ...staticRoutes.map((path) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency: 'weekly' as const,
    })),
    ...posts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: post.frontmatter.dateModified ?? post.frontmatter.date,
      changeFrequency: 'monthly' as const,
      ...(post.frontmatter.image ? { images: [absolute(post.frontmatter.image)] } : {}),
    })),
    ...items.map((item) => ({
      url: `${SITE_URL}/marketplace/${getItemCategory(item.type)}/${encodeURIComponent(item.id)}`,
      lastModified: item.updated_at ?? item.created_at,
      changeFrequency: 'weekly' as const,
    })),
    ...docsMeta.map((doc) => ({
      url: `${SITE_URL}${doc.href}`,
      changeFrequency: 'monthly' as const,
    })),
  ];
}

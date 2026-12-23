import type { MetadataRoute } from 'next';

import { getAllBlogPosts } from '@/app/lib/blog';
import {
  getItemCategory,
  getMarketplaceCollections,
  getMarketplaceItems,
  slugifyAuthor,
} from '@/app/lib/marketplace';
import { design, docs } from '@/app/lib/docs';
import { SITE_URL } from '@/app/lib/constants/site';

const staticRoutes = [
  '/',
  '/blog',
  '/blog/changelog',
  '/docs',
  '/design',
  '/marketplace',
  '/marketplace/collections',
  '/marketplace/authors',
  '/marketplace/create',
  '/showcase',
  '/download',
  '/desktop',
  '/demo',
  '/branding',
  '/contact',
  '/privacy',
  '/license',
];

export const dynamic = 'force-dynamic';

const absolute = (path: string) => (path.startsWith('http') ? path : `${SITE_URL}${path}`);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, items, collections, docsMeta, designMeta] = await Promise.all([
    getAllBlogPosts(),
    getMarketplaceItems(),
    getMarketplaceCollections().catch(() => []),
    docs.getAllMeta(),
    design.getAllMeta(),
  ]);

  const tags = [
    ...new Set(posts.flatMap((post) => post.frontmatter.tags ?? []).map((t) => t.toLowerCase())),
  ];

  const authorSlugs = [
    ...new Set(
      items
        .map((item) => item.author?.trim())
        .filter((author): author is string => Boolean(author))
        .map((author) => slugifyAuthor(author))
        .filter(Boolean),
    ),
  ];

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
    ...tags.map((tag) => ({
      url: `${SITE_URL}/blog/tag/${encodeURIComponent(tag)}`,
      changeFrequency: 'weekly' as const,
    })),
    ...items.map((item) => ({
      url: `${SITE_URL}/marketplace/${getItemCategory(item.type)}/${encodeURIComponent(item.id)}`,
      lastModified: item.updated_at ?? item.created_at,
      changeFrequency: 'weekly' as const,
    })),
    ...authorSlugs.map((slug) => ({
      url: `${SITE_URL}/marketplace/author/${slug}`,
      changeFrequency: 'weekly' as const,
    })),
    ...collections.map((collection) => ({
      url: `${SITE_URL}/marketplace/collection/${encodeURIComponent(collection.name)}`,
      changeFrequency: 'weekly' as const,
    })),
    ...[...docsMeta, ...designMeta].map((doc) => ({
      url: `${SITE_URL}${doc.href}`,
      changeFrequency: 'monthly' as const,
    })),
  ];
}

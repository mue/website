import type { MetadataRoute } from 'next';

import { getAllBlogPosts } from '@/app/lib/blog';
import {
  getItemCategory,
  getMarketplaceCollections,
  getMarketplaceItems,
  MARKETPLACE_KINDS,
  slugifyAuthor,
} from '@/app/lib/marketplace';
import { allArticles } from '@/app/lib/articles';
import { docsPages } from '@/app/lib/docs';
import { SITE_URL } from '@/app/lib/constants/site';

const staticRoutes = [
  '/',
  '/blog',
  '/blog/changelog',
  '/docs',
  '/guides',
  '/marketplace',
  ...Object.keys(MARKETPLACE_KINDS).map((kind) => `/marketplace/${kind}`),
  '/marketplace/themes',
  '/marketplace/collections',
  '/marketplace/authors',
  '/marketplace/create',
  '/showcase',
  '/about',
  '/download',
  '/desktop',
  '/demo',
  '/branding',
  '/contact',
  '/privacy',
  '/license',
  '/dmca',
];

export const dynamic = 'force-dynamic';

const absolute = (path: string) => (path.startsWith('http') ? path : `${SITE_URL}${path}`);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, items, collections] = await Promise.all([
    getAllBlogPosts(),
    getMarketplaceItems().catch(() => []),
    getMarketplaceCollections().catch(() => []),
  ]);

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
    })),
    ...allArticles.map(({ path, checked, image }) => ({
      url: `${SITE_URL}${path}`,
      lastModified: checked,
      ...(image ? { images: [absolute(image)] } : {}),
    })),
    ...posts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: post.frontmatter.dateModified ?? post.frontmatter.date,
      ...(post.frontmatter.image ? { images: [absolute(post.frontmatter.image)] } : {}),
    })),
    ...items.map((item) => ({
      url: `${SITE_URL}/marketplace/${getItemCategory(item.type)}/${encodeURIComponent(item.id)}`,
      lastModified: item.updated_at ?? item.created_at,
    })),
    ...authorSlugs.map((slug) => ({
      url: `${SITE_URL}/marketplace/author/${slug}`,
    })),
    ...collections.map((collection) => ({
      url: `${SITE_URL}/marketplace/collection/${encodeURIComponent(collection.name)}`,
    })),
    ...docsPages.map((doc) => ({
      url: `${SITE_URL}${doc.href}`,
    })),
  ];
}

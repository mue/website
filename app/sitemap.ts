import type { MetadataRoute } from 'next';

import { getAllBlogPosts } from '@/app/lib/blog';
import {
  getItemCategory,
  getMarketplaceCollections,
  getMarketplaceItems,
  slugifyAuthor,
} from '@/app/lib/marketplace';
import { COMPARE_CHECKED } from '@/app/lib/compare';
import { docsPages } from '@/app/lib/docs';
import { SITE_URL } from '@/app/lib/constants/site';
import { languagesOf, LOCALES, localizedPath } from '@/app/lib/i18n/locales';

const staticRoutes = [
  '/',
  '/blog',
  '/blog/changelog',
  '/docs',
  '/marketplace',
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
  '/donate',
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

  const entries: MetadataRoute.Sitemap = [
    ...staticRoutes.map((path) => ({
      url: `${SITE_URL}${path}`,
    })),
    { url: `${SITE_URL}/compare`, lastModified: COMPARE_CHECKED },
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

  return entries.flatMap(inEveryLanguage);
}

function inEveryLanguage(entry: MetadataRoute.Sitemap[number]) {
  const path = entry.url.slice(SITE_URL.length) || '/';
  const languages = languagesOf(path);

  if (!languages) return [entry];

  const alternates = {
    languages: Object.fromEntries(
      Object.entries(languages).map(([language, there]) => [language, `${SITE_URL}${there}`]),
    ),
  };

  return LOCALES.map((locale) => ({
    ...entry,
    url: `${SITE_URL}${localizedPath(path, locale)}`,
    alternates,
  }));
}

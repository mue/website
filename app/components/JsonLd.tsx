import type { FC } from 'react';

import { BROWSER_STORE_URLS } from '@/app/lib/constants/browser-links';
import { SITE_DESCRIPTION, SITE_URL } from '@/app/lib/constants/site';

type JsonLdProps = {
  data: Record<string, unknown>;
};

export const JsonLd: FC<JsonLdProps> = ({ data }) => {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  );
};

const ORGANIZATION_ID = `${SITE_URL}/#organization`;

const publisher = {
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: 'Mue',
  url: SITE_URL,
  logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon-512.png` },
};

export const OrganizationJsonLd: FC = () => {
  const data = {
    '@context': 'https://schema.org',
    ...publisher,
    description: SITE_DESCRIPTION,
    sameAs: [
      'https://github.com/mue',
      'https://x.com/getmue',
      'https://discord.gg/zv8C9F8',
      ...Object.values(BROWSER_STORE_URLS),
    ],
    foundingDate: '2018',
  };

  return <JsonLd data={data} />;
};

export const WebSiteJsonLd: FC = () => {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Mue',
    alternateName: ['Mue New Tab', 'Mue Tab'],
    url: `${SITE_URL}/`,
    description: SITE_DESCRIPTION,
    inLanguage: 'en-GB',
    publisher: { '@id': ORGANIZATION_ID },
  };

  return <JsonLd data={data} />;
};

/** The extension. It has no rating here because ours would have to come from the stores. */
export const SoftwareApplicationJsonLd: FC = () => {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${SITE_URL}/#extension`,
    name: 'Mue',
    alternateName: 'Mue New Tab',
    applicationCategory: 'BrowserApplication',
    applicationSubCategory: 'New tab extension',
    operatingSystem: 'Windows, macOS, Linux, ChromeOS',
    browserRequirements: 'Requires Chrome, Edge, Firefox, Whale or Brave on a computer',
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    downloadUrl: `${SITE_URL}/download`,
    installUrl: Object.values(BROWSER_STORE_URLS),
    screenshot: `${SITE_URL}/muetab_screenshot_2.webp`,
    license: 'https://opensource.org/license/bsd-3-clause',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP' },
    publisher: { '@id': ORGANIZATION_ID },
  };

  return <JsonLd data={data} />;
};

type ArticleJsonLdProps = {
  headline: string;
  description?: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  author?: string;
  image?: string;
  keywords?: string[];
  wordCount?: number;
  timeRequired?: string;
};

export const ArticleJsonLd: FC<ArticleJsonLdProps> = ({
  headline,
  description,
  url,
  datePublished,
  dateModified,
  author,
  image,
  keywords,
  wordCount,
  timeRequired,
}) => {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    datePublished,
    dateModified: dateModified || datePublished,
    author: author ? { '@type': 'Person', name: author } : publisher,
    ...(description && { description }),
    ...(image && { image: [new URL(image, SITE_URL).href] }),
    ...(keywords && keywords.length && { keywords: keywords.join(', ') }),
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    url,
    publisher,
    ...(wordCount && { wordCount }),
    ...(timeRequired && { timeRequired }),
  };

  return <JsonLd data={data} />;
};

type BreadcrumbItem = {
  position: number;
  name: string;
  item: string;
};

type BreadcrumbJsonLdProps = {
  items: BreadcrumbItem[];
};

export const BreadcrumbJsonLd: FC<BreadcrumbJsonLdProps> = ({ items }) => {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it) => ({
      '@type': 'ListItem',
      position: it.position,
      name: it.name,
      item: it.item,
    })),
  };

  return <JsonLd data={data} />;
};

type MarketplaceItemJsonLdProps = {
  name: string;
  description?: string;
  image?: string;
  url: string;
  author?: string;
  genre?: string;
  keywords?: string[];
  datePublished?: string;
  dateModified?: string;
};

export const MarketplaceItemJsonLd: FC<MarketplaceItemJsonLdProps> = ({
  author,
  keywords,
  ...item
}) => {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    ...item,
    ...(author && { author: { '@type': 'Thing', name: author } }),
    ...(keywords?.length && { keywords: keywords.join(', ') }),
    isAccessibleForFree: true,
    isPartOf: {
      '@type': 'CollectionPage',
      name: 'Mue marketplace',
      url: `${SITE_URL}/marketplace`,
    },
  };

  return <JsonLd data={data} />;
};

type TechArticleJsonLdProps = {
  headline: string;
  description?: string;
  url: string;
  wordCount?: number;
};

export const TechArticleJsonLd: FC<TechArticleJsonLdProps> = ({
  headline,
  description,
  url,
  wordCount,
}) => {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline,
    ...(description && { description }),
    url,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    publisher,
    ...(wordCount && { wordCount }),
  };

  return <JsonLd data={data} />;
};

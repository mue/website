import { readdirSync, readFileSync } from 'node:fs';
import type { NextConfig } from 'next';
import createBundleAnalyzer from '@next/bundle-analyzer';
import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare';

const PLAIN_HTML_BOTS =
  /[\w-]-Google|Google-[\w-]|Chrome-Lighthouse|Slurp|DuckDuckBot|baiduspider|yandex|sogou|bitlybot|tumblr|vkShare|quora link preview|redditbot|ia_archiver|Bingbot|BingPreview|applebot|facebookexternalhit|facebookcatalog|Twitterbot|LinkedInBot|Slackbot|Discordbot|WhatsApp|SkypeUriPreview|Yeti|googleweblight|GPTBot|OAI-SearchBot|ChatGPT-User|ClaudeBot|Claude-User|Claude-SearchBot|PerplexityBot|Perplexity-User|CCBot|Amazonbot|meta-externalagent|meta-externalfetcher|DuckAssistBot|MistralAI-User|YouBot|Bytespider/i;

const OLD_ADDRESSES = {
  '/about.html': '/about',
  '/features': '/about',
  '/press': '/about',
  '/brand': '/branding',
  '/branding.html': '/branding',
  '/contact.html': '/contact',
  '/terms': '/license',
  '/faq': '/docs/faq',
  '/changelog': '/blog/changelog',
  '/documentation': '/docs',
  '/alternatives': '/compare',
  '/compare/bonjourr': '/compare',
  '/compare/momentum': '/compare',
  '/compare/tabliss': '/compare',
  '/integrations': '/docs/faq',
  '/pricing': '/docs/faq',
  '/use-cases': '/about',
  '/guides': '/blog/tag/tutorial',
  '/guides/change-new-tab-page': '/blog/change-new-tab-page',
  '/guides/new-tab-background': '/blog/new-tab-background',
  '/guides/new-tab-clock': '/blog/new-tab-clock',
  '/guides/new-tab-ideas': '/blog/new-tab-ideas',
  '/guides/new-tab-to-do-list': '/blog/new-tab-to-do-list',
  '/templates': '/marketplace?type=preset_settings',
  '/marketplace/collection/n_sfw.com': '/marketplace?type=photo_packs',
  '/marketplace/packs': '/marketplace',
  '/marketplace/photo-packs': '/marketplace?type=photo_packs',
  '/marketplace/photo_packs': '/marketplace?type=photo_packs',
  '/marketplace/quote-packs': '/marketplace?type=quote_packs',
  '/marketplace/quote_packs': '/marketplace?type=quote_packs',
  '/marketplace/setups': '/marketplace?type=preset_settings',
  '/marketplace/presets': '/marketplace?type=preset_settings',
  '/marketplace/preset_settings': '/marketplace?type=preset_settings',
  '/marketplace/widgets': '/marketplace?type=widgets',
  '/marketplace/author': '/marketplace/authors',
  '/marketplace/collection': '/marketplace/collections',
};

const DEFAULT_LOCALE = 'en-GB';
const OTHER_LOCALES = readdirSync('messages')
  .filter((file) => file.endsWith('.json'))
  // Weblate adds a language as an empty file, which shouldn't list it until something is translated
  .filter((file) => /:\s*"[^"]/.test(readFileSync(`messages/${file}`, 'utf8')))
  .map((file) => file.slice(0, -'.json'.length))
  .filter((locale) => locale !== DEFAULT_LOCALE)
  .sort();
const LOCALES = [DEFAULT_LOCALE, ...OTHER_LOCALES];

// The pages are under app/[locale], and English keeps the addresses without a prefix
const UNPREFIXED = `(?!(?:${[...LOCALES, '_next', 'og', 'marketplace-markdown'].join('|')})(?:/|$))[^/]+`;

const ENGLISH_ONLY = 'docs|blog|privacy|dmca|license';

function languageRedirects() {
  const own = OTHER_LOCALES.join('|');
  // Next asks for the page again by its own address when it renews it
  const missing = [{ type: 'header' as const, key: 'x-prerender-revalidate' }];

  return [
    { source: `/${DEFAULT_LOCALE}`, destination: '/', permanent: true, missing },
    {
      // Link card pictures are named after the folder they are in
      source: `/${DEFAULT_LOCALE}/:path((?!.*opengraph-image).*)`,
      destination: '/:path',
      permanent: true,
      missing,
    },
    ...(own
      ? [
          {
            source: `/:locale(${own})/:section(${ENGLISH_ONLY})/:path*`,
            destination: '/:section/:path*',
            permanent: false,
          },
          {
            source: `/:locale(${own})/photography`,
            destination: '/:locale/showcase?view=photography',
            permanent: false,
          },
        ]
      : []),
  ];
}

const nextConfig: NextConfig = {
  env: { SITE_LOCALES: LOCALES.join(',') },
  htmlLimitedBots: PLAIN_HTML_BOTS,
  productionBrowserSourceMaps: false,
  poweredByHeader: false,
  reactCompiler: true,
  transpilePackages: ['@mue/ui', '@mue/widget-kit'],
  experimental: {
    globalNotFound: true,
    optimizePackageImports: ['simple-icons'],
  },
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.muetab.com' }],
  },
  async redirects() {
    return [
      ...Object.entries(OLD_ADDRESSES).map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
      { source: '/design/:path*', destination: '/docs/design/:path*', permanent: true },
      { source: '/og/design/:path*', destination: '/og/docs/design/:path*', permanent: true },
      ...languageRedirects(),
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        // Only the English link card pictures are drawn
        ...OTHER_LOCALES.map((locale) => ({
          source: `/${locale}/:path*/:image(opengraph-image[^/]*)`,
          destination: `/${DEFAULT_LOCALE}/:path*/:image`,
        })),
        { source: '/marketplace.md', destination: '/marketplace-markdown' },
        { source: '/marketplace/themes.md', destination: '/marketplace-markdown/themes' },
        {
          source: '/marketplace/:category(packs|presets|widgets)/:id([^/]+).md',
          destination: '/marketplace-markdown/:category/:id',
        },
      ],
      afterFiles: [
        { source: '/', destination: `/${DEFAULT_LOCALE}` },
        {
          source: `/:first(${UNPREFIXED})/:rest*`,
          destination: `/${DEFAULT_LOCALE}/:first/:rest*`,
        },
      ],
      fallback: [],
    };
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
        ],
      },
      {
        source: '/sitemap.xml',
        headers: [
          {
            key: 'Cloudflare-CDN-Cache-Control',
            value: 'public, max-age=300, stale-while-revalidate=3600',
          },
        ],
      },
      {
        source: `/:locale(${LOCALES.join('|')})?/marketplace/opengraph-image:suffix(.*)`,
        headers: [
          {
            key: 'Cloudflare-CDN-Cache-Control',
            value: 'public, max-age=3600, stale-while-revalidate=86400',
          },
        ],
      },
      {
        source: `/:locale(${LOCALES.join('|')})?/marketplace/:path*/opengraph-image:suffix(.*)`,
        headers: [
          {
            key: 'Cloudflare-CDN-Cache-Control',
            value: 'public, max-age=3600, stale-while-revalidate=86400',
          },
        ],
      },
    ];
  },
};

const withBundleAnalyzer = createBundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

export default withBundleAnalyzer(nextConfig);
initOpenNextCloudflareForDev();

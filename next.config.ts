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

const nextConfig: NextConfig = {
  htmlLimitedBots: PLAIN_HTML_BOTS,
  productionBrowserSourceMaps: false,
  poweredByHeader: false,
  reactCompiler: true,
  typedRoutes: true,
  transpilePackages: ['@mue/ui', '@mue/widget-kit'],
  experimental: {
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
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/marketplace.md', destination: '/marketplace-markdown' },
        { source: '/marketplace/themes.md', destination: '/marketplace-markdown/themes' },
        {
          source: '/marketplace/:category(packs|presets|widgets)/:id([^/]+).md',
          destination: '/marketplace-markdown/:category/:id',
        },
      ],
      afterFiles: [],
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
        source: '/marketplace/opengraph-image:suffix(.*)',
        headers: [
          {
            key: 'Cloudflare-CDN-Cache-Control',
            value: 'public, max-age=3600, stale-while-revalidate=86400',
          },
        ],
      },
      {
        source: '/marketplace/:path*/opengraph-image:suffix(.*)',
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

import type { NextConfig } from 'next';
import createBundleAnalyzer from '@next/bundle-analyzer';
import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare';

// The list Next.js ships with, plus the crawlers of AI assistants. They don't run scripts, and a
// page that waits for data otherwise sends its title and description after the end of the page.
const PLAIN_HTML_BOTS =
  /[\w-]-Google|Google-[\w-]|Chrome-Lighthouse|Slurp|DuckDuckBot|baiduspider|yandex|sogou|bitlybot|tumblr|vkShare|quora link preview|redditbot|ia_archiver|Bingbot|BingPreview|applebot|facebookexternalhit|facebookcatalog|Twitterbot|LinkedInBot|Slackbot|Discordbot|WhatsApp|SkypeUriPreview|Yeti|googleweblight|GPTBot|OAI-SearchBot|ChatGPT-User|ClaudeBot|Claude-User|Claude-SearchBot|PerplexityBot|Perplexity-User|CCBot|Amazonbot|meta-externalagent|meta-externalfetcher|DuckAssistBot|MistralAI-User|YouBot|Bytespider/i;

/** Addresses the site had before, some of them still linked to from elsewhere. */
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
  '/templates': '/marketplace/setups',
  '/marketplace/collection/n_sfw.com': '/marketplace/photo-packs',
  '/marketplace/packs': '/marketplace',
  '/marketplace/photo_packs': '/marketplace/photo-packs',
  '/marketplace/quote_packs': '/marketplace/quote-packs',
  '/marketplace/presets': '/marketplace/setups',
  '/marketplace/preset_settings': '/marketplace/setups',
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
    // optimised by the Cloudflare Images binding (IMAGES in wrangler.jsonc). Marketplace and
    // editor images can come from any host, so those use `unoptimized` instead of a wildcard here.
    // Object form, not new URL(): a URL pattern sets search to '' and rejects ?v= cache busters.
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
        {
          source: '/marketplace/:kind(photo-packs|quote-packs|setups|widgets|themes).md',
          destination: '/marketplace-markdown/:kind',
        },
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
        // Do not set X-Frame-Options: the extension embeds /marketplace/*?embed=true in an iframe.
        source: '/:path*',
        headers: [
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
        ],
      },
      {
        // CDN-cache dynamic sitemap without waking the Worker on every crawl.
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

// gives `next dev` access to Cloudflare bindings and request.cf
initOpenNextCloudflareForDev();

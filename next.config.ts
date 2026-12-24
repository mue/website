import type { NextConfig } from 'next';
import createBundleAnalyzer from '@next/bundle-analyzer';
import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare';

const nextConfig: NextConfig = {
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
      { source: '/design/:path*', destination: '/docs/design/:path*', permanent: true },
      { source: '/og/design/:path*', destination: '/og/docs/design/:path*', permanent: true },
    ];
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

import type { NextConfig } from 'next';
import createBundleAnalyzer from '@next/bundle-analyzer';
import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare';

const nextConfig: NextConfig = {
  productionBrowserSourceMaps: false,
  reactCompiler: true,
  typedRoutes: true,
  images: {
    // optimised by the Cloudflare Images binding (IMAGES in wrangler.jsonc). Marketplace and
    // editor images can come from any host, so those use `unoptimized` instead of a wildcard here.
    // Object form, not new URL(): a URL pattern sets search to '' and rejects ?v= cache busters.
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.muetab.com' }],
  },
};

const withBundleAnalyzer = createBundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

export default withBundleAnalyzer(nextConfig);

// gives `next dev` access to Cloudflare bindings and request.cf
initOpenNextCloudflareForDev();

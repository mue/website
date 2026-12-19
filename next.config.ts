import type { NextConfig } from 'next';
import createBundleAnalyzer from '@next/bundle-analyzer';
import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare';

const nextConfig: NextConfig = {
  productionBrowserSourceMaps: false,
};

const withBundleAnalyzer = createBundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

export default withBundleAnalyzer(nextConfig);

// gives `next dev` access to Cloudflare bindings and request.cf
initOpenNextCloudflareForDev();

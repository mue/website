import { defineCloudflareConfig } from '@opennextjs/cloudflare';
import staticAssetsIncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache';

// Serve prerendered pages and share cards from Workers static assets. Without an incremental
// cache every prerendered route (including opengraph-image) is re-rendered in the Worker, where
// the build-time .og-cache files do not exist. Nothing uses revalidation, so a read-only cache fits.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  // answer prerendered routes straight from the cache, before the Next.js server is loaded
  enableCacheInterception: true,
});

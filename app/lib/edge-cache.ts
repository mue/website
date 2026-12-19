// Cloudflare's per-subrequest cache options. Workers honour them on a zone (muetab.com); on
// workers.dev, in `next dev` and in the browser the extra field is ignored and this is a plain fetch.
type CfRequestInit = RequestInit & { cf?: { cacheTtl?: number; cacheEverything?: boolean } };

/** fetch() with the response kept in Cloudflare's edge cache for `ttl` seconds (GET only). */
export function edgeCachedFetch(input: string | URL, ttl: number, init?: RequestInit) {
  const options: CfRequestInit = { ...init, cf: { cacheTtl: ttl, cacheEverything: true } };
  return fetch(input, options);
}

export const MINUTE = 60;
export const HOUR = 60 * MINUTE;

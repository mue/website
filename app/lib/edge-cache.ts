type CfRequestInit = RequestInit & { cf?: { cacheTtl?: number; cacheEverything?: boolean } };

export function edgeCachedFetch(input: string | URL, ttl: number, init?: RequestInit) {
  const options: CfRequestInit = { ...init, cf: { cacheTtl: ttl, cacheEverything: true } };
  return fetch(input, options);
}

export const MINUTE = 60;
export const HOUR = 60 * MINUTE;

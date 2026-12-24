type CfRequestInit = RequestInit & { cf?: { cacheTtl?: number; cacheEverything?: boolean } };

export function edgeCachedFetch(input: string | URL, ttl: number, init?: RequestInit) {
  const options: CfRequestInit = { ...init, cf: { cacheTtl: ttl, cacheEverything: true } };
  return fetch(input, options);
}

export const MINUTE = 60;
export const HOUR = 60 * MINUTE;

const STALE_FOR = 7 * 24 * HOUR;
const MEMORY_LIMIT = 200;
const FETCHED_AT = 'x-fetched-at';

type Copy = { body: string; at: number };

export class UpstreamError extends Error {
  constructor(
    url: string,
    readonly status: number,
  ) {
    super(`${url} answered ${status}`);
  }
}

const memory = new Map<string, Copy>();

function workerCache() {
  return (globalThis.caches as unknown as { default?: Cache } | undefined)?.default;
}

function remember(url: string, copy: Copy) {
  memory.delete(url);
  memory.set(url, copy);

  if (memory.size > MEMORY_LIMIT) {
    memory.delete(memory.keys().next().value!);
  }
}

async function readCopy(url: string): Promise<Copy | undefined> {
  const known = memory.get(url);
  if (known) return known;

  const response = await workerCache()
    ?.match(url)
    .catch(() => undefined);

  if (!response) return undefined;

  const copy = { body: await response.text(), at: Number(response.headers.get(FETCHED_AT)) };
  remember(url, copy);
  return copy;
}

async function saveCopy(url: string, copy: Copy) {
  remember(url, copy);

  const response = new Response(copy.body, {
    headers: {
      'Cache-Control': `public, max-age=${STALE_FOR}`,
      'Content-Type': 'application/json',
      [FETCHED_AT]: String(copy.at),
    },
  });

  await workerCache()
    ?.put(url, response)
    .catch(() => {});
}

/**
 * Reads JSON through a cache of our own. api.muetab.com limits requests per address and counts
 * cached ones too, and every visitor shares the Worker's address, so a busy moment or a crawler
 * would otherwise empty the marketplace. An old copy is used when a new one can't be had.
 */
export async function cachedJson<T>(url: string, ttl: number): Promise<T> {
  const copy = await readCopy(url);

  if (copy && Date.now() - copy.at < ttl * 1000) {
    return JSON.parse(copy.body) as T;
  }

  let status = 503;

  try {
    const response = await edgeCachedFetch(url, ttl);

    if (response.ok) {
      const body = await response.text();
      const data = JSON.parse(body) as T;

      await saveCopy(url, { body, at: Date.now() });
      return data;
    }

    status = response.status;
  } catch {
    // no answer, or one that isn't JSON
  }

  if (copy && status !== 404) return JSON.parse(copy.body) as T;
  throw new UpstreamError(url, status);
}

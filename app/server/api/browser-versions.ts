import 'server-only';
import { cacheLife } from 'next/cache';

import { edgeCachedFetch, HOUR } from '@/app/lib/edge-cache';

// plain fetch only: Workers can't run the raw-socket HTTP clients store-scraping libraries use
// Versions change about weekly, so the store lookups are cached at the edge.
const TTL = 6 * HOUR;

async function fetchFirefoxVersion(): Promise<string | null> {
  try {
    const res = await edgeCachedFetch('https://addons.mozilla.org/api/v5/addons/addon/mue/', TTL);
    if (!res.ok) return null;
    const data = await res.json();
    return data.current_version?.version ?? null;
  } catch {
    return null;
  }
}

async function fetchChromeVersion(): Promise<string | null> {
  try {
    const res = await edgeCachedFetch(
      'https://chromewebstore.google.com/detail/bngmbednanpcfochchhgbkookpiaiaid?hl=en',
      TTL,
      {
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        },
      },
    );
    if (!res.ok) return null;
    const html = await res.text();
    // the page's embedded item data holds `"<version>",[<updated timestamp>],"<size>"`
    const match = /"(\d+(?:\.\d+)+)",\[\d+,\d+\],"[\d.]+\s?[KMG]i?B"/.exec(html);
    return match?.[1] ?? null;
  } catch {
    return null;
  }
}

async function fetchEdgeVersion(): Promise<string | null> {
  try {
    const res = await edgeCachedFetch(
      'https://microsoftedge.microsoft.com/addons/getproductdetailsbycrxid/aepnglgjfokepefimhbnibfjekidhmja',
      TTL,
      {
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 Edg/120.0.0.0',
        },
      },
    );
    if (!res.ok) return null;
    const data = await res.json();
    return data.version ?? null;
  } catch {
    return null;
  }
}

export async function getBrowserVersions() {
  'use cache';
  cacheLife('hours');
  const [chrome, edge, firefox] = await Promise.all([
    fetchChromeVersion(),
    fetchEdgeVersion(),
    fetchFirefoxVersion(),
  ]);
  return { chrome, edge, firefox, whale: chrome };
}

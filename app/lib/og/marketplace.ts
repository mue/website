import { getCloudflareContext } from '@opennextjs/cloudflare';
import {
  getItemCategory,
  type MarketplaceItemDetail,
  type MarketplaceItemSummary,
} from '@/app/lib/marketplace';
import { getMarketplaceItem } from '@/app/server/api/marketplace';
import type { Artwork, OgCardProps } from '@/app/lib/og/card';

const MAX_BYTES = 5_000_000;

// Only fetch artwork on the marketplace's image hosts, never arbitrary URLs or API feeds.
const hosts = new Set([
  'images.unsplash.com',
  'i.imgur.com',
  'cdn.muetab.com',
  'avatars.githubusercontent.com',
  'i.ibb.co',
  'images.pexels.com',
  'mue.n-sfw.com',
]);

async function remoteImage(src: string, signal: AbortSignal): Promise<string | undefined> {
  try {
    const url = new URL(src);
    if (url.hostname === 'imgur.com') url.hostname = 'i.imgur.com';
    if (url.protocol !== 'https:' || url.port || !hosts.has(url.hostname)) return;
    if (url.hostname === 'images.unsplash.com') {
      url.searchParams.delete('auto');
      url.searchParams.set('fm', 'jpg');
      url.searchParams.set('w', '1200');
    }
    let response = await fetch(url, {
      headers: { accept: 'image/jpeg,image/png,image/gif' },
      // Cloudflare Workers rejects redirect: 'error'; 'manual' + response.ok rejects 3xx too.
      redirect: 'manual',
      signal,
    });
    // Some hosts serve a regional block notice as a successful image response.
    if (!response.ok || /not available/i.test(response.statusText) || !response.body) return;
    let type = response.headers.get('content-type')?.split(';')[0].trim();
    if (!type || !/^image\/(jpeg|png|gif|webp|avif)$/.test(type)) return;
    if (
      type === 'image/webp' ||
      type === 'image/avif' ||
      Number(response.headers.get('content-length')) > MAX_BYTES
    ) {
      const { env } = await getCloudflareContext({ async: true });
      if (!env.IMAGES) return;
      const transformed = await env.IMAGES.input(response.body)
        .transform({ width: 1200, height: 1200, fit: 'scale-down' })
        .output({ format: 'image/jpeg', quality: 85 });
      response = transformed.response();
      type = 'image/jpeg';
    }
    const bytes = Buffer.from(await response.arrayBuffer());
    if (!bytes.length || bytes.length > MAX_BYTES) return;
    // Imgur's UK block page is a 336 × 478 PNG, even for JPEG URLs. Next's build
    // cache retains the bytes but drops the original "not available" status text.
    if (
      url.hostname === 'i.imgur.com' &&
      type === 'image/png' &&
      bytes.length >= 24 &&
      bytes.readUInt32BE(16) === 336 &&
      bytes.readUInt32BE(20) === 478
    )
      return;
    return `data:${type};base64,${bytes.toString('base64')}`;
  } catch {
    return undefined;
  }
}

type Preview = Pick<OgCardProps, 'image' | 'quote'>;

// Bound the whole search as well as each host. A broken first photo must not hide the rest.
async function firstImage(
  candidates: Artwork[],
  deadline: AbortSignal,
): Promise<Artwork | undefined> {
  const seen = new Set<string>();
  for (const candidate of candidates) {
    if (deadline.aborted) break;
    if (seen.has(candidate.src)) continue;
    seen.add(candidate.src);
    const src = await remoteImage(
      candidate.src,
      AbortSignal.any([deadline, AbortSignal.timeout(2000)]),
    );
    if (src) return { ...candidate, src };
  }
}

export async function itemPreview(
  item: MarketplaceItemDetail,
  deadline = AbortSignal.timeout(5000),
): Promise<Preview> {
  const candidates: Artwork[] = (item.photos ?? []).slice(0, 3).flatMap(({ url, photographer }) => {
    const urls = new Set([url?.default, ...Object.values(url ?? {})]);
    return [...urls]
      .filter(Boolean)
      .slice(0, 2)
      .map((src) => ({ src, photographer }));
  });
  if (item.screenshot_url && item.screenshot_url !== item.icon_url) {
    candidates.push({ src: item.screenshot_url });
  }
  const image = await firstImage(candidates, deadline);
  if (image) return { image };

  const quotes = item.quotes?.filter((q) => q.quote?.trim()) ?? [];
  const quote = quotes.find((q) => q.quote.length <= 95) ?? quotes[0];
  if (quote) return { quote: { text: quote.quote, author: quote.author } };
  return {
    image: item.icon_url
      ? await firstImage([{ src: item.icon_url, icon: true }], deadline)
      : undefined,
  };
}

// Author and collection pages only carry summaries. Prefer an actual photo pack from this set.
export async function groupPreview(
  items: MarketplaceItemSummary[],
  cover?: string,
): Promise<Preview> {
  const deadline = AbortSignal.timeout(5000);
  if (cover) {
    const image = await firstImage([{ src: cover }], deadline);
    if (image) return { image };
  }
  // For a group we can start with packs whose artwork isn't region-restricted.
  const packs = items
    .filter((item) => item.type === 'photo_packs' && !item.api_enabled && item.item_count)
    .sort(
      (a, b) =>
        Number(!!a.icon_url?.includes('imgur.com/')) - Number(!!b.icon_url?.includes('imgur.com/')),
    );
  for (const item of (packs.length ? packs : items).slice(0, 3)) {
    if (deadline.aborted) break;
    const detail = await getMarketplaceItem(getItemCategory(item.type), item.id).catch(() => null);
    if (!detail) continue;
    const preview = await itemPreview(detail, deadline);
    if (preview.image || preview.quote) return preview;
  }
  return {};
}

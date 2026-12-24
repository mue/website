const IMGUR = ['i.imgur.com', 'imgur.com'];

/**
 * Imgur answers some countries with a picture saying it isn't available, so its pictures load
 * through DuckDuckGo. Only for showing: links and messages to Mue keep the original address.
 */
export function shownPhoto(src: string): string {
  if (!URL.canParse(src)) return src;

  const { hostname, protocol, pathname } = new URL(src);

  if (!IMGUR.includes(hostname) || !/^https?:$/.test(protocol)) return src;
  if (/\.(mp4|gifv|webm)$/i.test(pathname)) return src;

  return `https://proxy.duckduckgo.com/iu/?u=${encodeURIComponent(src)}`;
}

/** Asks Unsplash for a photo no wider than it is shown. Other hosts can't resize. */
export function sizedPhoto(src: string, width: number): string {
  if (!src.startsWith('https://images.unsplash.com/')) return shownPhoto(src);

  const url = new URL(src);
  const wanted = Math.min(width, Number(url.searchParams.get('w')) || width);

  url.searchParams.set('w', String(wanted));
  url.searchParams.delete('h');
  return url.toString();
}

/** The width of a collection's picture in a list, on a sharp screen. */
export const COLLECTION_WIDTH = 720;

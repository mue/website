const IMGUR = ['i.imgur.com', 'imgur.com'];

export function shownPhoto(src: string): string {
  if (!URL.canParse(src)) return src;

  const { hostname, protocol, pathname } = new URL(src);

  if (!IMGUR.includes(hostname) || !/^https?:$/.test(protocol)) return src;
  if (/\.(mp4|gifv|webm)$/i.test(pathname)) return src;

  return `https://proxy.duckduckgo.com/iu/?u=${encodeURIComponent(src)}`;
}

export function sizedPhoto(src: string, width: number): string {
  if (!src.startsWith('https://images.unsplash.com/')) return shownPhoto(src);

  const url = new URL(src);
  const wanted = Math.min(width, Number(url.searchParams.get('w')) || width);

  url.searchParams.set('w', String(wanted));
  url.searchParams.delete('h');
  return url.toString();
}

export const COLLECTION_WIDTH = 720;

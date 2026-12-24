/** Asks Unsplash for a photo no wider than it is shown. Other hosts can't resize, so they stay. */
export function sizedPhoto(src: string, width: number): string {
  if (!src.startsWith('https://images.unsplash.com/')) return src;

  const url = new URL(src);
  const wanted = Math.min(width, Number(url.searchParams.get('w')) || width);

  url.searchParams.set('w', String(wanted));
  url.searchParams.delete('h');
  return url.toString();
}

/** The width of a collection's picture in a list, on a sharp screen. */
export const COLLECTION_WIDTH = 720;

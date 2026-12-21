import { decode, isBlurhashValid } from 'blurhash';

export function blurHashToDataURL(blurHash: string): string | undefined {
  if (!isBlurhashValid(blurHash).result) return undefined;

  const width = 16;
  const height = 9;

  const pixels = decode(blurHash, width, height);
  const rectangles = Array.from({ length: width * height }, (_, index) => {
    const offset = index * 4;
    const colour = [pixels[offset], pixels[offset + 1], pixels[offset + 2]]
      .map((channel) => channel.toString(16).padStart(2, '0'))
      .join('');
    return `<rect x="${index % width}" y="${Math.floor(index / width)}" width="1" height="1" fill="#${colour}"/>`;
  }).join('');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid slice"><defs><filter id="b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.5"/></filter></defs><g filter="url(#b)">${rectangles}</g></svg>`;

  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

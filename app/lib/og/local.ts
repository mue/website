import 'server-only';
import { cacheLife } from 'next/cache';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

// Only works where the build-time .og-cache exists (next build / next dev). Marking it
// `'use cache'` lets Cache Components prerender the local share cards into the build cache;
// if one is ever rendered in the Worker, leave the artwork out rather than returning a 500.
export async function localImage(src: string): Promise<{ src: string } | undefined> {
  'use cache';
  cacheLife('max');
  try {
    const jpeg = await readFile(join(process.cwd(), '.og-cache', src + '.jpg'));
    return { src: `data:image/jpeg;base64,${jpeg.toString('base64')}` };
  } catch {
    console.warn(`og: no local artwork for ${src}`);
    return undefined;
  }
}

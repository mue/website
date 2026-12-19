import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

// Only works where the build-time .og-cache exists (next build / next dev). Prerendered cards are
// served from the incremental cache in production; if one is ever rendered in the Worker, leave the
// artwork out rather than failing the whole card with a 500.
export async function localImage(src: string): Promise<{ src: string } | undefined> {
  try {
    const jpeg = await readFile(join(process.cwd(), '.og-cache', src + '.jpg'));
    return { src: `data:image/jpeg;base64,${jpeg.toString('base64')}` };
  } catch {
    console.warn(`og: no local artwork for ${src}`);
    return undefined;
  }
}

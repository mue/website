import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export async function localImage(src: string): Promise<{ src: string } | undefined> {
  try {
    const jpeg = await readFile(join(process.cwd(), '.og-cache', src + '.jpg'));
    return { src: `data:image/jpeg;base64,${jpeg.toString('base64')}` };
  } catch {
    console.warn(`og: no local artwork for ${src}`);
    return undefined;
  }
}

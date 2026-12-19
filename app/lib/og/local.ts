import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

// Only used by prerendered cards. Dynamic marketplace cards have no local filesystem.
export async function localImage(src: string) {
  const jpeg = await readFile(join(process.cwd(), '.og-cache', src + '.jpg'));
  return { src: `data:image/jpeg;base64,${jpeg.toString('base64')}` };
}

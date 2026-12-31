import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { getCloudflareContext } from '@opennextjs/cloudflare';

type Assets = { fetch: (url: string) => Promise<Response> };

async function fromWorker(path: string) {
  const { env } = await getCloudflareContext({ async: true });
  const assets = (env as unknown as { ASSETS?: Assets }).ASSETS;
  const response = await assets?.fetch(`https://assets.local${path}`);

  return response?.ok ? Buffer.from(await response.arrayBuffer()) : null;
}

const fromDisk = (path: string) => readFile(join(process.cwd(), 'public', path));

export async function publicJpeg(path: string) {
  const bytes =
    (await fromWorker(path).catch(() => null)) ?? (await fromDisk(path).catch(() => null));

  return bytes ? `data:image/jpeg;base64,${bytes.toString('base64')}` : undefined;
}

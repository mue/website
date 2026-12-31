import { readPicture } from '@mue/widget-kit/link';

import { SITE_URL } from '@/app/lib/constants/site';
import { OG_CONTENT_TYPE } from '@/app/lib/og/card';
import { setupCard } from '@/app/lib/og/setup';

const headers = {
  'Content-Type': OG_CONTENT_TYPE,
  'Cache-Control': 'public, max-age=86400',
  'Cloudflare-CDN-Cache-Control': 'public, max-age=86400, stale-while-revalidate=518400',
  'X-Robots-Tag': 'noindex',
};

export async function GET(request: Request) {
  try {
    const code = new URL(request.url).searchParams.get('see') ?? '';
    const card = await setupCard(readPicture(code));

    return new Response(await card.arrayBuffer(), { headers });
  } catch {
    return Response.redirect(`${SITE_URL}/share/card/plain`, 302);
  }
}

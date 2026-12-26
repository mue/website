import { SITE_URL } from '@/app/lib/constants/site';
import { isMarketplaceKind, isMissing } from '@/app/lib/marketplace';
import {
  itemMarkdown,
  kindMarkdown,
  marketplaceMarkdown,
  themesMarkdown,
} from '@/app/lib/marketplace-markdown';

export const dynamic = 'force-dynamic';

type Context = { params: Promise<{ path?: string[] }> };

async function pageAt([first, id, ...rest]: string[]) {
  if (rest.length > 0) return null;
  if (!first) return marketplaceMarkdown();
  if (id) return itemMarkdown(first, id);
  if (first === 'themes') return themesMarkdown();

  return isMarketplaceKind(first) ? kindMarkdown(first) : null;
}

/** The marketplace as Markdown. next.config.ts sends /marketplace.md and the like here. */
export async function GET(_: Request, { params }: Context) {
  const path = ((await params).path ?? []).map(decodeURIComponent);

  const text = await pageAt(path).catch((error) => {
    if (isMissing(error)) return null;
    throw error;
  });

  if (!text) return new Response('Not found', { status: 404 });

  const page = ['/marketplace', ...path.map(encodeURIComponent)].join('/');

  return new Response(text, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=300, stale-while-revalidate=3600',
      'Access-Control-Allow-Origin': '*',
      Link: `<${SITE_URL}${page}>; rel="canonical"`,
    },
  });
}

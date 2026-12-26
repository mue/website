// @ts-ignore: `opennextjs-cloudflare build` writes it
import site from './.open-next/worker.js';

type Env = { ASSETS: { fetch: (request: Request) => Promise<Response> } };
type Handler = { fetch: (request: Request, env: Env, context: unknown) => Promise<Response> };

const wantsMarkdown = ({ method, headers }: Request) =>
  (method === 'GET' || method === 'HEAD') && headers.get('Accept')?.includes('text/markdown');

/** The Markdown that scripts/markdown-pages.mjs wrote for a page, if it has any. */
async function markdownOf(request: Request, env: Env) {
  const { origin, pathname } = new URL(request.url);
  const path = pathname.replace(/\/+$/, '');
  if (!path) return null;

  const file = await env.ASSETS.fetch(
    new Request(`${origin}${path}.md`, { method: request.method }),
  );
  if (!file.ok) return null;

  return new Response(file.body, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      Link: `<${origin}${path}>; rel="canonical"`,
      Vary: 'Accept',
    },
  });
}

export default {
  async fetch(request, env, context) {
    const markdown = wantsMarkdown(request) && (await markdownOf(request, env));
    return markdown || (site as Handler).fetch(request, env, context);
  },
} satisfies Handler;

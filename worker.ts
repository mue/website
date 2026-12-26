// @ts-ignore: `opennextjs-cloudflare build` writes it
import site from './.open-next/worker.js';

type Env = { ASSETS: { fetch: (request: Request) => Promise<Response> } };
type Handler = { fetch: (request: Request, env: Env, context: unknown) => Promise<Response> };

const wantsMarkdown = ({ method, headers }: Request) =>
  (method === 'GET' || method === 'HEAD') && headers.get('Accept')?.includes('text/markdown');

/** A page as Markdown: a file from scripts/markdown-pages.mjs, or made on request for the marketplace. */
async function markdownOf(request: Request, env: Env, context: unknown) {
  const { origin, pathname } = new URL(request.url);
  const path = pathname.replace(/\/+$/, '');
  if (!path) return null;

  const wanted = new Request(`${origin}${path}.md`, { method: request.method });
  const file = path.startsWith('/marketplace')
    ? await (site as Handler).fetch(wanted, env, context)
    : await env.ASSETS.fetch(wanted);

  const isMarkdown = file.headers.get('Content-Type')?.startsWith('text/markdown');
  if (!file.ok || !isMarkdown) return null;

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
    const markdown = wantsMarkdown(request) && (await markdownOf(request, env, context));
    return markdown || (site as Handler).fetch(request, env, context);
  },
} satisfies Handler;

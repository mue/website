import { refusesFraming } from './frame-policy';

const MAX_LENGTH = 2048;
const TIMEOUT = 8000;

const answer = (refused: boolean | null, status = 200) =>
  Response.json(
    { refused },
    { status, headers: { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' } },
  );

function publicUrl(text: string) {
  if (text.length > MAX_LENGTH || !URL.canParse(text)) {
    return null;
  }

  const url = new URL(text);
  const named = /\.[a-z][a-z\d-]*$/.test(url.hostname);

  return /^https?:$/.test(url.protocol) && !url.port && named ? url : null;
}

/**
 * Tells the extension whether a site lets itself be embedded, which browsers hide from pages.
 * The address comes in the body because request logs keep URLs. Never log or store it.
 * `refused` is null when there is no clear answer, such as a bot check or an error page.
 */
export async function POST(request: Request) {
  const url = publicUrl((await request.text()).trim());

  if (!url) {
    return answer(null, 400);
  }

  const from = request.headers.get('origin') ?? '';
  const origin = new URL(URL.canParse(from) ? from : 'https://demo.muetab.com');

  try {
    const response = await fetch(url, {
      cache: 'no-store',
      signal: AbortSignal.timeout(TIMEOUT),
      headers: {
        Accept: 'text/html,application/xhtml+xml',
        'Sec-Fetch-Dest': 'iframe',
        'Sec-Fetch-Mode': 'navigate',
        'Sec-Fetch-Site': 'cross-site',
        'User-Agent': 'Mozilla/5.0 (compatible; MueEmbedCheck/1.0; +https://muetab.com)',
      },
    });

    await response.body?.cancel();

    return answer(response.ok ? refusesFraming(response.headers, origin) : null);
  } catch {
    return answer(null);
  }
}

import { publicUrl } from '@/app/lib/public-url';
import { shortText } from '@/app/lib/request-text';

import { refusesFraming } from './frame-policy';

const TIMEOUT = 8000;

const answer = (refused: boolean | null, status = 200) => {
  return Response.json(
    { refused },
    { status, headers: { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' } },
  );
};

export async function POST(request: Request) {
  const url = publicUrl(await shortText(request));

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

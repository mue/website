import type { Setup } from '@mue/widget-kit/setup';

import { ogCard } from '@/app/lib/og/card';
import { setupFrame } from '@/app/lib/og/setup';
import { inEnglish } from '@/app/lib/i18n/translate';

export const dynamic = 'force-static';

const EXAMPLE: Setup = { v: 1, look: { theme: 'dark' } };

export async function GET() {
  return ogCard({
    title: inEnglish('share.meta.fallback_title'),
    description: inEnglish('share.meta.fallback_description'),
    path: '/share',
    ...(await setupFrame(EXAMPLE)),
  });
}

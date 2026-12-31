import type { Setup } from '@mue/widget-kit/setup';

import { ogCard } from '@/app/lib/og/card';
import { setupFrame } from '@/app/lib/og/setup';
import { SHARED } from '@/app/lib/shared-setup';

export const dynamic = 'force-static';

const EXAMPLE: Setup = { v: 1, look: { theme: 'dark' } };

export async function GET() {
  return ogCard({ ...SHARED, path: '/share', ...(await setupFrame(EXAMPLE)) });
}

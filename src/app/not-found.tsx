import type { Metadata } from 'next';

import { NotFoundPage } from '@/components/not-found-page';

export const metadata: Metadata = { title: 'Page not found | Mue' };

export default function NotFound() {
  return <NotFoundPage />;
}

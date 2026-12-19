import type { Metadata } from 'next';

import { NotFoundPage } from '@/app/components/NotFoundPage';

export const metadata: Metadata = { title: 'Page not found | Mue' };

export default function NotFound() {
  return <NotFoundPage />;
}

import type { Metadata } from 'next';

import { NotFoundPage } from '@/app/components/NotFoundPage';
import { getI18n } from '@/app/lib/i18n/server';

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();

  return { title: t('errors.not_found.meta_title') };
}

export default function NotFound() {
  return <NotFoundPage />;
}

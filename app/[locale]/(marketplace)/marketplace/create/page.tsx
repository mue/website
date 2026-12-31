import { RequiresJs } from '@/app/components/RequiresJs';

import { CreateAddonPage } from './CreatePage';
import { localizedMetadata } from '@/app/lib/i18n/metadata';
import { getI18n } from '@/app/lib/i18n/server';

export function generateMetadata() {
  return localizedMetadata('/marketplace/create', (t) => ({
    title: t('create.meta.title'),
    description: t('create.meta.description'),
  }));
}

export default async function Page() {
  const { t } = await getI18n();

  return (
    <RequiresJs message={t('create.requires_js')}>
      <CreateAddonPage />
    </RequiresJs>
  );
}

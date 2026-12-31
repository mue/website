import { getBrowserVersions } from '@/app/server/api/browser-versions';

import { SoftwareApplicationJsonLd } from '@/app/components/JsonLd';

import { DownloadPage } from './DownloadPage';
import { localizedMetadata } from '@/app/lib/i18n/metadata';

export const dynamic = 'force-dynamic';

export function generateMetadata() {
  return localizedMetadata('/download', (t) => ({
    title: t('download.meta.title'),
    description: t('download.meta.description'),
  }));
}

export default function Page() {
  const versions = getBrowserVersions().catch(() => ({
    chrome: null,
    edge: null,
    firefox: null,
    whale: null,
  }));

  return (
    <>
      <SoftwareApplicationJsonLd />
      <DownloadPage versions={versions} />
    </>
  );
}

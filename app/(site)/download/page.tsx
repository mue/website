import type { Metadata } from 'next';

import { getBrowserVersions } from '@/app/server/api/browser-versions';

import { SoftwareApplicationJsonLd } from '@/app/components/JsonLd';

import { DownloadPage } from './DownloadPage';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  alternates: { canonical: '/download' },
  title: 'Download Mue for Chrome, Edge and Firefox | Mue',
  description:
    'Add Mue to Chrome, Edge, Firefox or Whale from the official store. A free, open-source new tab page that needs no account and takes under a minute to set up.',
};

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

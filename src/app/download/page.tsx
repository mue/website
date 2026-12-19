import type { Metadata } from 'next';

import { getBrowserVersions } from '@/server/api/browser-versions';

import { DownloadPage } from './download-page';

// store versions are read per request
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Download | Mue',
  description: 'Download Mue for Chrome, Edge, Firefox, and Whale.',
};

export default async function Page() {
  const versions = await getBrowserVersions().catch(() => ({
    chrome: null,
    edge: null,
    firefox: null,
    whale: null,
  }));
  return <DownloadPage versions={versions} />;
}

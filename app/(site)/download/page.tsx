import type { Metadata } from 'next';

import { getBrowserVersions } from '@/app/server/api/browser-versions';

import { DownloadPage } from './DownloadPage';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  alternates: { canonical: '/download' },
  title: 'Download | Mue',
  description: 'Download Mue for Chrome, Edge, Firefox, and Whale.',
};

export default function Page() {
  const versions = getBrowserVersions().catch(() => ({
    chrome: null,
    edge: null,
    firefox: null,
    whale: null,
  }));

  return <DownloadPage versions={versions} />;
}

import type { Metadata } from 'next';

import { DemoPage } from './DemoPage';

export const metadata: Metadata = {
  alternates: { canonical: '/demo' },
  title: 'Demo | Mue',
  description: 'Try Mue in your browser without installing.',
};

export default function Page() {
  return <DemoPage />;
}

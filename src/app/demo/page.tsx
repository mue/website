import type { Metadata } from 'next';

import { DemoPage } from './demo-page';

export const metadata: Metadata = {
  title: 'Demo | Mue',
  description: 'Try Mue in your browser without installing.',
};

export default function Page() {
  return <DemoPage />;
}

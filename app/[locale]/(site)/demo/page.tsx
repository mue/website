import type { Metadata } from 'next';

import { DemoPage } from './DemoPage';

export const metadata: Metadata = {
  alternates: { canonical: '/demo' },
  title: 'Try the Mue new tab page in your browser | Mue',
  description:
    'Use the real Mue new tab page here, with nothing to install. Change the photo, clock and widgets, then add it to your browser if you like it.',
};

export default function Page() {
  return <DemoPage />;
}

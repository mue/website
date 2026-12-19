import type { Metadata } from 'next';

import { RequiresJs } from '@/app/components/RequiresJs';

import { CreateAddonPage } from './CreatePage';

export const metadata: Metadata = {
  alternates: { canonical: '/marketplace/create' },
  title: 'Create – Marketplace | Mue',
  description:
    'Create and submit your own photo packs, quote packs, and preset settings to the Mue marketplace.',
};

export default function Page() {
  return (
    <RequiresJs message="The pack creator runs in your browser, so it needs JavaScript. Turn it on and reload the page.">
      <CreateAddonPage />
    </RequiresJs>
  );
}

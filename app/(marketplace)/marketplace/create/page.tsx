import type { Metadata } from 'next';

import { RequiresJs } from '@/app/components/RequiresJs';

import { CreateAddonPage } from './CreatePage';

export const metadata: Metadata = {
  alternates: { canonical: '/marketplace/create' },
  title: 'Create – Marketplace | Mue',
  description:
    'Make a widget without code, or share your setup, photos and quotes with everyone who uses Mue.',
};

export default function Page() {
  return (
    <RequiresJs message="This page runs in your browser, so it needs JavaScript. Turn it on and reload the page.">
      <CreateAddonPage />
    </RequiresJs>
  );
}

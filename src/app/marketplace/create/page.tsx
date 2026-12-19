import type { Metadata } from 'next';

import { CreateAddonPage } from './create-page';

export const metadata: Metadata = {
  title: 'Create – Marketplace | Mue',
  description:
    'Create and submit your own photo packs, quote packs, and preset settings to the Mue marketplace.',
};

export default function Page() {
  return <CreateAddonPage />;
}

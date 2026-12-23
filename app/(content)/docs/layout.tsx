import type { ReactNode } from 'react';

import { DocsFrame } from '@/app/(content)/docs/_components/DocsFrame';

import { docs } from '@/app/lib/docs';

export default function DocsLayout({ children }: { children: ReactNode }) {
  return <DocsFrame collection={docs}>{children}</DocsFrame>;
}

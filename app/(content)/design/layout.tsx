import type { ReactNode } from 'react';

import { DocsFrame } from '@/app/(content)/docs/_components/DocsFrame';

import { design } from '@/app/lib/docs';

export default function DesignLayout({ children }: { children: ReactNode }) {
  return (
    <DocsFrame collection={design} expanded>
      {children}
    </DocsFrame>
  );
}

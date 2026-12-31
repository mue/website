'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { usePlainPathname } from '@/app/lib/i18n/client';

export function SidebarScroll({ children }: { children: ReactNode }) {
  const pathname = usePlainPathname();
  const area = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = area.current;
    const link = box?.querySelector('[aria-current="page"]');
    if (!box || !link) return;

    const bounds = box.getBoundingClientRect();
    const target = link.getBoundingClientRect();

    if (target.top < bounds.top || target.bottom > bounds.bottom) {
      box.scrollTop += target.top - bounds.top - bounds.height / 2;
    }
  }, [pathname]);

  return (
    <div
      ref={area}
      className="mt-4 min-h-0 flex-1 overflow-y-auto overscroll-contain px-0.5 py-1 pr-4 [scrollbar-width:thin]"
    >
      {children}
    </div>
  );
}

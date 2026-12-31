'use client';

import { useEffect } from 'react';

import { usePlainPathname } from '@/app/lib/i18n/client';

export function ScrollToTop() {
  const pathname = usePlainPathname();

  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

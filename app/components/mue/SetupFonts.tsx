'use client';

import { useEffect } from 'react';

export function SetupFonts({ href }: { href: string }) {
  useEffect(() => {
    const links = [...document.querySelectorAll<HTMLLinkElement>('link[data-setup-font]')];
    if (links.some((link) => link.href === href)) return;

    const link = document.createElement('link');

    link.rel = 'stylesheet';
    link.href = href;
    link.dataset.setupFont = '';
    document.head.append(link);
  }, [href]);

  return null;
}

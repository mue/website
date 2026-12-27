'use client';

import { useEffect } from 'react';

import { useEmbed } from '@/app/lib/embed-context';
import { nameOf } from '@/app/lib/words/words';

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

interface BreadcrumbTrackerProps {
  breadcrumbs: BreadcrumbItem[];
  item?: { type?: string; name: string; display_name: string };
}

export function BreadcrumbTracker({ breadcrumbs, item }: BreadcrumbTrackerProps) {
  const { isEmbed, sendMessage, words } = useEmbed();

  useEffect(() => {
    if (isEmbed) {
      const enhancedBreadcrumbs = breadcrumbs.map((b, index) => ({
        ...b,
        label: item && index === breadcrumbs.length - 1 ? nameOf(words, item) : b.label,
        clickable: !!b.href,
      }));

      sendMessage('marketplace:breadcrumbs', {
        breadcrumbs: enhancedBreadcrumbs,
      });
    }
  }, [isEmbed, sendMessage, breadcrumbs, item, words]);

  return null;
}

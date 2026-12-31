'use client';

import { useEffect } from 'react';

import { useEmbed } from '@/app/lib/embed-context';
import { nameOf } from '@/app/lib/words/words';
import { useWordSource } from '@/app/lib/words/use-word-source';

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

interface BreadcrumbTrackerProps {
  breadcrumbs: BreadcrumbItem[];
  item?: { type?: string; name: string; display_name: string };
  headed?: boolean;
}

export function BreadcrumbTracker({ breadcrumbs, item, headed }: BreadcrumbTrackerProps) {
  const { isEmbed, sendMessage } = useEmbed();
  const words = useWordSource();

  useEffect(() => {
    if (isEmbed) {
      const enhancedBreadcrumbs = breadcrumbs.map((b, index) => ({
        ...b,
        label: item && index === breadcrumbs.length - 1 ? nameOf(words, item) : b.label,
        clickable: !!b.href,
      }));

      sendMessage('marketplace:breadcrumbs', {
        breadcrumbs: enhancedBreadcrumbs,
        headed,
      });
    }
  }, [isEmbed, sendMessage, breadcrumbs, item, headed, words]);

  return null;
}

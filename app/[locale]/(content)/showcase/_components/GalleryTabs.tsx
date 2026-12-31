'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

import { useGlide } from '@mue/ui/motion';
import { TabLine } from '@mue/ui/tabs';
import { Camera, Monitor } from 'lucide-react';

const tabs = [
  { label: 'Setups', href: '/showcase', view: null, icon: Monitor },
  { label: 'Photography', href: '/showcase?view=photography', view: 'photography', icon: Camera },
] as const;

export function GalleryTabs() {
  const view = useSearchParams().get('view') === 'photography' ? 'photography' : null;
  const glide = useGlide();

  return (
    <nav aria-label="Showcase galleries" className="mt-8 flex gap-7 border-b border-border">
      {tabs.map(({ label, href, view: own, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          scroll={false}
          aria-current={own === view ? 'page' : undefined}
          className="relative -mb-px inline-flex items-center gap-2 py-3 font-semibold text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:text-foreground"
        >
          <Icon className="size-4" aria-hidden="true" />
          {label}

          {own === view && (
            <span className="absolute -inset-x-3 inset-y-0">
              <TabLine glide={glide} />
            </span>
          )}
        </Link>
      ))}
    </nav>
  );
}

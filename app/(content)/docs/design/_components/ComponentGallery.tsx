import { nudgeStyles } from '@mue/ui/motion-styles';
import { cn } from '@/app/lib/utils';
import Link from 'next/link';

import { ArrowRight } from 'lucide-react';

import { findDocsNode } from '@/app/lib/docs';

import { ComponentPreview } from './ComponentPreviews';

export function ComponentGallery() {
  const pages = findDocsNode(['design', 'components'])?.children ?? [];

  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {pages.map(({ title, description, href, slug }) => (
        <li
          key={href}
          className="flex flex-col overflow-hidden rounded-xl bg-card ring-1 ring-border"
        >
          <div className="flex min-h-48 flex-1 items-center justify-center bg-background p-6">
            <ComponentPreview name={slug[2]} />
          </div>
          <Link
            href={href as any}
            className="group border-t border-border p-4 transition-colors hover:bg-muted focus-visible:-outline-offset-2"
          >
            <span className="flex items-center gap-2 font-semibold transition-colors group-hover:text-brand-ink">
              {title}
              <ArrowRight className={cn('size-4 text-brand-ink', nudgeStyles.forward)} />
            </span>
            <span className="mt-1 block text-(length:--text-body) text-muted-foreground">
              {description}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

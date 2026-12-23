import Link from 'next/link';

import { ArrowRight } from 'lucide-react';

import { design } from '@/app/lib/docs';

import { ComponentPreview } from './ComponentPreviews';

export async function ComponentGallery() {
  const pages = (await design.getAllMeta()).filter(({ slug }) => slug[0] === 'components');

  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {pages.map(({ title, description, href, slug }) => (
        <li
          key={href}
          className="flex flex-col overflow-hidden rounded-xl bg-card ring-1 ring-border"
        >
          <div className="flex min-h-48 flex-1 items-center justify-center bg-background p-6">
            <ComponentPreview name={slug[1]} />
          </div>
          <Link
            href={href as any}
            className="group border-t border-border p-4 transition-colors hover:bg-muted focus-visible:-outline-offset-2"
          >
            <span className="flex items-center gap-2 font-semibold transition-colors group-hover:text-brand-ink">
              {title}
              <ArrowRight className="size-4 text-brand-ink transition-transform group-hover:translate-x-1" />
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

'use client';

import { useId, useState } from 'react';

import { glideStyles, Trail, useGlide } from '@mue/ui/motion';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { usePlainPathname } from '@/app/lib/i18n/client';

import type { DocTreeNode } from '@/app/lib/docs';
import { cn } from '@/app/lib/utils';

export function DocsSidebar({ tree }: { tree: DocTreeNode[] }) {
  const pathname = usePlainPathname().replace(/\/$/, '');
  const glide = useGlide();

  return (
    <nav aria-label="Documentation" className="relative isolate text-sm">
      <Trail item="[data-row]" className="rounded-md bg-muted" />

      <ul className="space-y-1.5">
        {tree.map((node) => (
          <SidebarItem key={node.href} node={node} pathname={pathname} glide={glide} />
        ))}
      </ul>
    </nav>
  );
}

type SidebarItemProps = {
  node: DocTreeNode;
  pathname: string;
  glide: ReturnType<typeof useGlide>;
  nested?: boolean;
};

function SidebarItem({ node, pathname, glide, nested = false }: SidebarItemProps) {
  const listId = useId();
  const active = node.href === pathname;
  const current = active || pathname.startsWith(`${node.href}/`);

  const [open, setOpen] = useState(current);
  const [lastPathname, setLastPathname] = useState(pathname);

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(current);
  }

  return (
    <li className={cn(nested && 'relative pl-2')}>
      {nested && active && (
        <span
          ref={glide}
          aria-hidden
          data-glide
          className={cn(glideStyles, 'top-1.5 -left-[1.5px] h-5 w-0.5 rounded-full bg-brand')}
        />
      )}

      <div
        data-row
        className="relative flex items-center gap-1 before:absolute before:inset-x-0 before:-inset-y-1 before:-z-1"
      >
        <Link
          href={node.href as any}
          aria-current={active ? 'page' : undefined}
          className={cn(
            'min-w-0 flex-1 truncate rounded-md px-3 py-1.5 transition-colors',
            node.children ? 'font-semibold' : 'font-medium',
            current ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
          )}
        >
          {node.title}
        </Link>

        {node.children && (
          <button
            type="button"
            data-js-only
            aria-label={`${node.title} pages`}
            aria-expanded={open}
            aria-controls={listId}
            onClick={() => setOpen(!open)}
            className="flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <ChevronRight className={cn('size-4 transition-transform', open && 'rotate-90')} />
          </button>
        )}
      </div>

      {node.children && (
        <ul id={listId} hidden={!open} className="mt-1 ml-3 space-y-1 border-l border-border">
          {node.children.map((child) => (
            <SidebarItem key={child.href} node={child} pathname={pathname} glide={glide} nested />
          ))}
        </ul>
      )}
    </li>
  );
}

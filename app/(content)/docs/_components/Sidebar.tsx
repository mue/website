'use client';

import { useId, useState } from 'react';

import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import type { DocTreeNode } from '@/app/lib/docs';
import { cn } from '@/app/lib/utils';

export function DocsSidebar({ tree }: { tree: DocTreeNode[] }) {
  const pathname = usePathname().replace(/\/$/, '');

  return (
    <nav aria-label="Documentation" className="text-sm">
      <ul className="space-y-1.5">
        {tree.map((node) => (
          <SidebarItem key={node.href} node={node} pathname={pathname} />
        ))}
      </ul>
    </nav>
  );
}

type SidebarItemProps = { node: DocTreeNode; pathname: string; nested?: boolean };

function SidebarItem({ node, pathname, nested = false }: SidebarItemProps) {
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
    <li
      className={cn(
        nested && 'relative pl-2',
        nested &&
          active &&
          'before:absolute before:top-1.5 before:-left-[1.5px] before:h-5 before:w-0.5 before:rounded-full before:bg-brand',
      )}
    >
      <div className="flex items-center gap-1">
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
            <SidebarItem key={child.href} node={child} pathname={pathname} nested />
          ))}
        </ul>
      )}
    </li>
  );
}

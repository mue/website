'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import type { DocTreeNode } from '@/app/lib/docs';
import { cn } from '@/app/lib/utils';

type DocsSidebarProps = {
  tree: DocTreeNode[];
  /** Keep every section open on small screens too. */
  expanded?: boolean;
};

export function DocsSidebar({ tree, expanded = false }: DocsSidebarProps) {
  const pathname = usePathname();

  return (
    <nav className="space-y-4 text-sm">
      {tree.map((item) => (
        <SidebarSection
          key={item.slug.join('/')}
          node={item}
          activeHref={pathname}
          expanded={expanded}
        />
      ))}
    </nav>
  );
}

function hasActive(node: DocTreeNode, href: string): boolean {
  return node.href === href || (node.children ?? []).some((child) => hasActive(child, href));
}

function SidebarSection({
  node,
  activeHref,
  expanded,
  depth = 0,
}: {
  node: DocTreeNode;
  activeHref: string;
  expanded: boolean;
  depth?: number;
}) {
  const normalizedActiveHref = activeHref.replace(/\/$/, '');

  const isActive = node.href === normalizedActiveHref;
  const isAncestor = hasActive(node, normalizedActiveHref);

  const hasChildren = node.children && node.children.length > 0;

  return (
    <div
      className={cn(
        depth > 0 && 'pl-3',
        isAncestor &&
          depth > 0 &&
          'relative before:absolute before:left-0 before:top-2 before:bottom-2 before:w-px before:bg-primary/40',
      )}
    >
      <Link
        href={node.href as any}
        data-active={isActive ? 'true' : 'false'}
        className={cn(
          'flex items-center justify-between rounded-md px-3 py-1.5 transition-all',
          isActive && '!text-brand-ink font-semibold',
          !isActive && isAncestor
            ? 'bg-muted/70 text-foreground font-medium'
            : 'text-muted-foreground hover:text-foreground hover:bg-muted/50',
          !isActive && node.hasPage ? 'font-medium' : '',
          !isActive && !node.hasPage ? 'font-semibold' : '',
        )}
        aria-current={isActive ? 'page' : undefined}
      >
        <span className={cn('truncate', isActive && 'font-semibold')}>{node.title}</span>

        {hasChildren && (
          <span
            className={cn(
              'inline-flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-semibold',
              isAncestor
                ? 'bg-primary/15 text-brand-ink'
                : 'bg-secondary text-secondary-foreground',
            )}
          >
            {node.children?.length ?? 0}
          </span>
        )}
      </Link>

      {hasChildren && (
        <div
          className={cn(
            'mt-2 space-y-1 border-l pl-3',
            !isAncestor && !expanded && 'hidden lg:block',
          )}
        >
          {node.children!.map((child) => (
            <SidebarSection
              key={child.slug.join('/')}
              node={child}
              activeHref={activeHref}
              expanded={expanded}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}

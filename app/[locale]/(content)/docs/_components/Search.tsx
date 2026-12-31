'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';

import type { Route } from 'next';
import { useRouter } from 'next/navigation';
import { usePlainPathname } from '@/app/lib/i18n/client';

import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/app/components/ui/Command';
import { Button } from '@/app/components/ui/Button';
import { Badge } from '@/app/components/ui/Badge';

import { cn } from '@/app/lib/utils';
import type { DocTreeNode } from '@/app/lib/docs';

type SearchItem = { node: DocTreeNode; section: string };

const toItems = (nodes: DocTreeNode[], parents: string[] = []): SearchItem[] =>
  nodes.flatMap((node) => [
    { node, section: parents.join(' / ') || 'Documentation' },
    ...toItems(node.children ?? [], [...parents, node.title]),
  ]);

export function DocsSearch({ tree }: { tree: DocTreeNode[] }) {
  const router = useRouter();
  const pathname = usePlainPathname();
  const [open, setOpen] = useState(false);
  const items = useMemo(() => toItems(tree), [tree]);

  const handleOpen = useCallback(() => setOpen(true), []);

  const handleSelect = useCallback(
    (href: string) => {
      setOpen(false);
      router.push(href as Route);
    },
    [router],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <Button
        data-js-only
        variant="outline"
        className="w-full justify-between text-left text-muted-foreground"
        onClick={handleOpen}
      >
        <span className="flex items-center gap-2 overflow-hidden min-w-0">
          <span className="shrink-0">Search docs...</span>
        </span>
        <kbd className="inline-flex items-center gap-1 rounded border bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground shrink-0 ml-2">
          <span>⌘</span>
          <span>K</span>
        </kbd>
      </Button>

      <CommandDialog open={open} onOpenChange={setOpen} className="sm:max-w-xl">
        <Command>
          <CommandInput placeholder="Search documentation..." />

          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Pages">
              {items.map(({ node, section }) => (
                <CommandItem
                  key={node.href}
                  value={`${node.title} ${section}`}
                  keywords={node.description ? [node.description] : undefined}
                  onSelect={() => handleSelect(node.href)}
                  className={cn(
                    'max-sm:flex-col max-sm:items-start',
                    pathname === node.href && 'bg-primary/10',
                  )}
                >
                  <div className="flex flex-col gap-1">
                    <span className="font-medium">{node.title}</span>
                    {node.description && (
                      <span className="text-xs text-muted-foreground">{node.description}</span>
                    )}
                  </div>
                  <Badge variant="secondary" className="sm:ml-auto">
                    {section}
                  </Badge>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  );
}

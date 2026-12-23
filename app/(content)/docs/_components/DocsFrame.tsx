import { Suspense, type ReactNode } from 'react';

import { DocsSearch } from '@/app/(content)/docs/_components/Search';
import { DocsSidebar } from '@/app/(content)/docs/_components/Sidebar';
import { DocsMobileMenu } from '@/app/(content)/docs/_components/MobileMenu';
import { ScrollArea } from '@/app/components/ui/ScrollArea';
import { Skeleton } from '@/app/components/ui/Skeleton';

import type { DocsCollection } from '@/app/lib/docs';

import '@/app/(content)/_components/prose.css';
import '@/app/(content)/docs/docs.css';

type DocsFrameProps = {
  collection: DocsCollection;
  /** Show every page in the mobile menu, not only those in the open section. */
  expanded?: boolean;
  children: ReactNode;
};

export async function DocsFrame({ collection, expanded, children }: DocsFrameProps) {
  const [tree, docsMeta] = await Promise.all([collection.getTree(), collection.getAllMeta()]);

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-background via-background to-muted/40">
      <div className="mx-auto w-full max-w-7xl px-6 py-10 lg:flex lg:items-start lg:gap-16">
        <Suspense fallback={<SidebarSkeleton />}>
          <DocsMobileMenu
            tree={tree}
            docsMeta={docsMeta}
            title={collection.name}
            searchPlaceholder={collection.searchPlaceholder}
            expanded={expanded}
          />
          <aside className="hidden w-64 shrink-0 lg:block lg:sticky lg:top-28 lg:self-start">
            <ScrollArea className="pr-4 lg:max-h-[calc(100vh-9rem)]">
              <div className="p-0.5">
                <DocsSearch docs={docsMeta} placeholder={collection.searchPlaceholder} />
              </div>
              <div className="mt-6 space-y-4">
                <DocsSidebar tree={tree} />
              </div>
            </ScrollArea>
          </aside>
        </Suspense>

        <div className="min-w-0 flex-1 pb-16 lg:pb-0">{children}</div>
      </div>
    </div>
  );
}

function SidebarSkeleton() {
  return (
    <>
      <div className="mb-6 lg:hidden">
        <Skeleton className="h-(--size-control) w-full" />
      </div>

      <aside className="hidden w-64 shrink-0 lg:block">
        <Skeleton className="h-(--size-control) w-full" />
        <div className="mt-6 space-y-2">
          {[...Array(8)].map((_, i) => (
            <Skeleton key={i} className="h-8 w-full rounded-md" />
          ))}
        </div>
      </aside>
    </>
  );
}

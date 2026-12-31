import { Suspense, type ReactNode } from 'react';

import { DocsSearch } from '@/app/[locale]/(content)/docs/_components/Search';
import { DocsSidebar } from '@/app/[locale]/(content)/docs/_components/Sidebar';
import { SidebarScroll } from '@/app/[locale]/(content)/docs/_components/SidebarScroll';
import { DocsMobileMenu } from '@/app/[locale]/(content)/docs/_components/MobileMenu';
import { Skeleton } from '@/app/components/ui/Skeleton';

import { docsTree } from '@/app/lib/docs';

import '@/app/[locale]/(content)/_components/prose.css';
import '@/app/[locale]/(content)/docs/docs.css';

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-background via-background to-muted/40">
      <div className="mx-auto w-full max-w-7xl px-6 py-10 lg:flex lg:items-start lg:gap-16">
        <Suspense fallback={<SidebarSkeleton />}>
          <DocsMobileMenu tree={docsTree} />
          <aside className="hidden w-64 shrink-0 lg:sticky lg:top-28 lg:flex lg:max-h-[calc(100dvh-9rem)] lg:flex-col lg:self-start">
            <div className="shrink-0 p-0.5 pr-4">
              <DocsSearch tree={docsTree} />
            </div>
            <SidebarScroll>
              <DocsSidebar tree={docsTree} />
            </SidebarScroll>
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

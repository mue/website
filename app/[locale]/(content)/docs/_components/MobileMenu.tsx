'use client';

import { useState } from 'react';

import { Menu } from 'lucide-react';
import { usePlainPathname } from '@/app/lib/i18n/client';

import { DocsSearch } from '@/app/[locale]/(content)/docs/_components/Search';
import { DocsSidebar } from '@/app/[locale]/(content)/docs/_components/Sidebar';
import { Button } from '@/app/components/ui/Button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/app/components/ui/Sheet';

import type { DocTreeNode } from '@/app/lib/docs';

export function DocsMobileMenu({ tree }: { tree: DocTreeNode[] }) {
  const pathname = usePlainPathname();
  const [openOn, setOpenOn] = useState<string | null>(null);

  return (
    <div className="mb-6 lg:hidden">
      <Sheet open={openOn === pathname} onOpenChange={(open) => setOpenOn(open ? pathname : null)}>
        <SheetTrigger asChild>
          <Button variant="outline" size="sm">
            <Menu className="h-4 w-4" />
            <span>Menu</span>
          </Button>
        </SheetTrigger>

        <SheetContent
          side="left"
          className="flex w-80 flex-col gap-0 p-0 [&>[data-slot='sheet-close']]:top-[10px] [&>[data-slot='sheet-close']]:right-[10px] [&>[data-slot='sheet-close']]:flex [&>[data-slot='sheet-close']]:h-9 [&>[data-slot='sheet-close']]:w-9 [&>[data-slot='sheet-close']]:items-center [&>[data-slot='sheet-close']]:justify-center [&>[data-slot='sheet-close']]:rounded-lg [&>[data-slot='sheet-close']]:border [&>[data-slot='sheet-close']]:border-foreground/20 [&>[data-slot='sheet-close']]:opacity-100 [&>[data-slot='sheet-close']_svg]:size-4"
        >
          <SheetHeader className="flex h-14 shrink-0 flex-row items-center border-b border-border px-4">
            <SheetTitle className="text-sm font-semibold">Documentation</SheetTitle>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto px-4 py-4">
            <DocsSearch tree={tree} />
            <div className="mt-6">
              <DocsSidebar tree={tree} />
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

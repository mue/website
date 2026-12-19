import type { ReactNode } from 'react';

import { cn } from '@/app/lib/utils';

type MarketplaceHeaderProps = {
  title: ReactNode;
  description?: ReactNode;
  /** Sits opposite the title on wide screens. */
  children?: ReactNode;
  /** Leading mark beside the title, e.g. an author monogram. */
  mark?: ReactNode;
  compact?: boolean;
};

/** Heading block for the marketplace's listing pages, set like the blog's. */
export function MarketplaceHeader({
  title,
  description,
  children,
  mark,
  compact,
}: MarketplaceHeaderProps) {
  return (
    <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <div className="flex max-w-3xl items-end gap-5">
        {mark}
        <div className="min-w-0">
          <h1
            className={cn(
              'font-display text-balance text-foreground',
              compact ? 'text-3xl' : 'text-[2.5rem] sm:text-5xl',
            )}
          >
            {title}
          </h1>
          {description && (
            <p
              className={cn(
                'max-w-xl text-pretty text-muted-foreground',
                compact ? 'mt-1.5 text-sm' : 'mt-2 text-sm sm:text-base',
              )}
            >
              {description}
            </p>
          )}
        </div>
      </div>
      {children}
    </header>
  );
}

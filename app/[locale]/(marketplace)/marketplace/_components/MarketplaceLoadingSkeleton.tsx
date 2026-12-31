'use client';

import type { ReactNode } from 'react';

import { Skeleton } from '@/app/components/ui/Skeleton';
import { cn } from '@/app/lib/utils';
import { useI18n } from '@/app/lib/i18n/client';

export function MarketplaceLoadingSkeleton() {
  const { t } = useI18n();

  return (
    <div
      className="flex flex-col gap-10"
      aria-busy="true"
      aria-label={t('market.loading.marketplace')}
    >
      <div className="space-y-3">
        <Skeleton className="h-(--size-control-lg) w-full rounded-(--radius-control)" />
        <div className="flex gap-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-8 w-24 rounded-md" />
          ))}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="aspect-[16/9] rounded-xl" />
        ))}
      </div>
      <PackGridSkeleton />
    </div>
  );
}

export function MarketplacePageSkeleton({
  label,
  children,
  className,
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      aria-busy="true"
      aria-label={label}
      className={cn(
        'mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-10 px-6 pt-2 pb-24 sm:pt-6 lg:px-8 embed:gap-6 embed:px-4 embed:py-6',
        className,
      )}
    >
      {children}
    </div>
  );
}

export function MarketplaceBreadcrumbSkeleton() {
  return (
    <div className="flex items-center gap-3 embed:hidden">
      <Skeleton className="h-8 w-8 rounded-full" />
      <Skeleton className="h-4 w-40" />
    </div>
  );
}

export function MarketplaceHeaderSkeleton({ mark = false }: { mark?: boolean }) {
  return (
    <div className="flex items-end gap-5">
      {mark && (
        <Skeleton className="h-20 w-20 shrink-0 rounded-2xl sm:h-24 sm:w-24 embed:h-14 embed:w-14" />
      )}
      <div className="flex-1 space-y-3">
        <Skeleton className="h-10 w-64 max-w-full sm:h-12 embed:h-8" />
        <Skeleton className="h-4 w-80 max-w-full" />
      </div>
    </div>
  );
}

export function PackGridSkeleton({ count = 8, className }: { count?: number; className?: string }) {
  return (
    <div
      className={cn(
        'grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5 embed:md:grid-cols-4 embed:lg:gap-4',
        className,
      )}
    >
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="overflow-hidden rounded-xl ring-1 ring-border">
          <Skeleton className="aspect-[4/3] rounded-none" />
          <div className="space-y-2 p-4">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3.5 w-1/2" />
            <Skeleton className="mt-4 h-3 w-1/3" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ItemSkeleton({ className }: { className?: string }) {
  const { t } = useI18n();

  return (
    <MarketplacePageSkeleton label={t('market.loading.other')} className={cn('min-h-0', className)}>
      <div className="flex items-center gap-4">
        <Skeleton className="h-14 w-14 shrink-0 rounded-xl" />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-3.5 w-44" />
        </div>
        <Skeleton className="h-(--size-control-lg) w-60 rounded-(--radius-control) max-sm:hidden" />
      </div>

      <Skeleton className="aspect-[21/9] rounded-2xl" />

      <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_15rem]">
        <div className="flex flex-col gap-3">
          <Skeleton className="h-3.5 w-full" />
          <Skeleton className="h-3.5 w-5/6" />
          <Skeleton className="h-3.5 w-2/3" />
        </div>
        <Skeleton className="h-44 rounded-xl" />
      </div>
    </MarketplacePageSkeleton>
  );
}

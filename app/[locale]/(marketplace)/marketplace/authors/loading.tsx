'use client';

import {
  MarketplaceBreadcrumbSkeleton,
  MarketplaceHeaderSkeleton,
  MarketplacePageSkeleton,
} from '@/app/[locale]/(marketplace)/marketplace/_components/MarketplaceLoadingSkeleton';
import { Skeleton } from '@/app/components/ui/Skeleton';
import { useI18n } from '@/app/lib/i18n/client';

export default function Loading() {
  const { t } = useI18n();

  return (
    <MarketplacePageSkeleton label={t('market.loading.authors')} className="gap-12 pt-4 sm:pt-8">
      <div className="flex flex-col gap-8">
        <MarketplaceBreadcrumbSkeleton />
        <MarketplaceHeaderSkeleton />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="rounded-xl p-5 ring-1 ring-border">
            <div className="flex items-center gap-4">
              <Skeleton className="h-14 w-14 shrink-0 rounded-2xl" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-3.5 w-16" />
              </div>
            </div>

            <div className="mt-5 flex gap-1.5">
              <Skeleton className="h-5 w-20 rounded-full" />
              <Skeleton className="h-5 w-16 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </MarketplacePageSkeleton>
  );
}

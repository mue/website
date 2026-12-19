import {
  MarketplaceBreadcrumbSkeleton,
  MarketplacePageSkeleton,
} from '@/app/(marketplace)/marketplace/_components/MarketplaceLoadingSkeleton';
import { Skeleton } from '@/app/components/ui/Skeleton';

/** Mirrors ItemLead: swatch and title, the cover, then overview beside the details. */
export default function Loading() {
  return (
    <MarketplacePageSkeleton label="Loading item">
      <MarketplaceBreadcrumbSkeleton />
      <div className="flex flex-col gap-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-5">
            <Skeleton className="h-20 w-20 shrink-0 rounded-2xl sm:h-24 sm:w-24 embed:h-16 embed:w-16" />
            <div className="space-y-3">
              <Skeleton className="h-10 w-64 max-w-full sm:h-12 embed:h-8" />
              <Skeleton className="h-4 w-48" />
            </div>
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-11 w-36 rounded-lg" />
            <Skeleton className="h-11 w-11 rounded-lg" />
          </div>
        </div>

        <Skeleton className="aspect-[16/9] w-full rounded-2xl sm:aspect-[21/9]" />

        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
          <div className="space-y-3">
            <Skeleton className="mb-5 h-7 w-32" />
            <Skeleton className="h-4 w-full max-w-3xl" />
            <Skeleton className="h-4 w-full max-w-3xl" />
            <Skeleton className="h-4 w-2/3 max-w-3xl" />
          </div>
          <div>
            <Skeleton className="h-6 w-24" />
            <div className="mt-4 grid grid-cols-2 gap-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-[4.25rem] rounded-xl" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </MarketplacePageSkeleton>
  );
}

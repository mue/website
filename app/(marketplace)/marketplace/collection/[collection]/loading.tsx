import {
  MarketplaceBreadcrumbSkeleton,
  MarketplacePageSkeleton,
  PackGridSkeleton,
} from '@/app/(marketplace)/marketplace/_components/MarketplaceLoadingSkeleton';
import { Skeleton } from '@/app/components/ui/Skeleton';

/** The collection's photo header, its title at the foot, then its packs. */
export default function Loading() {
  return (
    <MarketplacePageSkeleton label="Loading collection" className="gap-12 pt-4 sm:pt-8">
      <div className="flex flex-col gap-8">
        <MarketplaceBreadcrumbSkeleton />
        <div className="flex min-h-72 flex-col justify-end rounded-2xl bg-ink p-6 sm:min-h-96 sm:p-10 embed:min-h-48 embed:p-5">
          <Skeleton className="h-10 w-72 max-w-full bg-white/10 sm:h-14" />
          <Skeleton className="mt-4 h-5 w-96 max-w-full bg-white/10" />
          <Skeleton className="mt-5 h-4 w-20 bg-white/10" />
        </div>
      </div>
      <PackGridSkeleton />
    </MarketplacePageSkeleton>
  );
}

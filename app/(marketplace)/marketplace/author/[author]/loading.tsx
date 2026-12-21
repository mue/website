import {
  MarketplaceBreadcrumbSkeleton,
  MarketplaceHeaderSkeleton,
  MarketplacePageSkeleton,
  PackGridSkeleton,
} from '@/app/(marketplace)/marketplace/_components/MarketplaceLoadingSkeleton';
import { Skeleton } from '@/app/components/ui/Skeleton';

export default function Loading() {
  return (
    <MarketplacePageSkeleton label="Loading author" className="gap-12 pt-4 sm:pt-8">
      <div className="flex flex-col gap-8">
        <MarketplaceBreadcrumbSkeleton />
        <MarketplaceHeaderSkeleton mark />
        <Skeleton className="h-11 w-full max-w-lg rounded-xl" />
      </div>

      <PackGridSkeleton />
    </MarketplacePageSkeleton>
  );
}

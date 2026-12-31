import {
  MarketplaceBreadcrumbSkeleton,
  MarketplaceHeaderSkeleton,
  MarketplacePageSkeleton,
} from '@/app/[locale]/(marketplace)/marketplace/_components/MarketplaceLoadingSkeleton';
import { Skeleton } from '@/app/components/ui/Skeleton';

export default function Loading() {
  return (
    <MarketplacePageSkeleton label="Loading collections" className="gap-10 pt-4 sm:pt-8">
      <div className="flex flex-col gap-8">
        <MarketplaceBreadcrumbSkeleton />
        <MarketplaceHeaderSkeleton />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="aspect-[4/3] rounded-xl" />
        ))}
      </div>
    </MarketplacePageSkeleton>
  );
}

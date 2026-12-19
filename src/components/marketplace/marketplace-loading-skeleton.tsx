import { Skeleton } from '@/components/ui/skeleton';

export function MarketplaceLoadingSkeleton() {
  return (
    <div className="flex flex-col gap-10" aria-busy="true" aria-label="Loading marketplace">
      <div className="space-y-3">
        <Skeleton className="h-14 w-full rounded-xl" />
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
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
        {Array.from({ length: 8 }).map((_, i) => (
          <Skeleton key={i} className="aspect-[4/5] rounded-xl" />
        ))}
      </div>
    </div>
  );
}

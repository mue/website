import { MarketplaceLoadingSkeleton } from '@/app/[locale]/(marketplace)/marketplace/_components/MarketplaceLoadingSkeleton';

export default function Loading() {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-10 px-6 pt-16 pb-24 sm:pt-24 lg:px-8 embed:h-screen embed:min-h-0 embed:gap-4 embed:px-4 embed:py-6">
      <MarketplaceLoadingSkeleton />
    </div>
  );
}

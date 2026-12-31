import { Say } from '@/app/lib/words/Say';
import { SetupContents } from '@/app/components/mue/SetupContents';
import { WidgetSites } from '@/app/[locale]/(marketplace)/marketplace/_components/WidgetSites';
import { QuotesTable } from '@/app/[locale]/(marketplace)/marketplace/_components/QuotesTable';
import { PhotoGallery } from '@/app/[locale]/(marketplace)/marketplace/_components/PhotoGallery';
import { NoContentEmptyState } from '@/app/[locale]/(marketplace)/marketplace/_components/EmptyState';

import type { MarketplaceItemDetail } from '@/app/lib/marketplace';
import type { PackNames } from '@/app/lib/setup-words';

type ItemContentsProps = {
  data: MarketplaceItemDetail;
  isPhotoPack: boolean;
  isQuotePack: boolean;
  names: PackNames;
  showCount: boolean;
};

function QuotesHeading({ count, showCount }: { count: number; showCount: boolean }) {
  return (
    <div className="mb-6 embed:mb-4 flex items-baseline justify-between gap-4 border-b border-border pb-4 embed:pb-3">
      <h2 className="text-2xl font-bold embed:text-[17px] text-foreground">
        <Say id="discover.item.details.quotes" />
      </h2>
      {showCount && (
        <span className="plate-caption tabular">
          <Say id="discover.counts.quotes" values={{ count }} />
        </span>
      )}
    </div>
  );
}

export function ItemContents({
  data,
  isPhotoPack,
  isQuotePack,
  names,
  showCount,
}: ItemContentsProps) {
  if (isPhotoPack) {
    if (data.photos && data.photos.length > 0) {
      return (
        <section>
          <PhotoGallery photos={data.photos} itemName={data.display_name} showCount={showCount} />
        </section>
      );
    }

    if (data.api_enabled) return null;

    return <NoContentEmptyState />;
  }

  if (isQuotePack) {
    if (!data.quotes || data.quotes.length === 0) return <NoContentEmptyState />;

    return (
      <section>
        <QuotesHeading count={data.quotes.length} showCount={showCount} />
        <QuotesTable quotes={data.quotes} />
      </section>
    );
  }

  if (data.recipe) return <WidgetSites recipe={data.recipe} />;

  const setup = data.setup ?? (data.items && { v: 1, widgets: data.items });
  if (!setup) return <NoContentEmptyState />;

  return (
    <section>
      <h2 className="mb-6 embed:mb-4 border-b border-border pb-4 embed:pb-3 text-2xl font-bold embed:text-[17px] text-foreground">
        <Say id="discover.item.contents" />
      </h2>
      <SetupContents setup={setup} names={names} />
      <p className="mt-6 max-w-2xl text-sm text-muted-foreground">
        <Say id={data.setup ? 'discover.item.setup_note' : 'discover.item.widget_note'} />
      </p>
    </section>
  );
}

import { SetupContents } from '@/app/components/mue/SetupContents';
import { WidgetSites } from '@/app/(marketplace)/marketplace/_components/WidgetSites';
import { QuotesTable } from '@/app/(marketplace)/marketplace/_components/QuotesTable';
import { PhotoGallery } from '@/app/(marketplace)/marketplace/_components/PhotoGallery';
import { NoContentEmptyState } from '@/app/(marketplace)/marketplace/_components/EmptyState';

import type { MarketplaceItemDetail } from '@/app/lib/marketplace';
import type { PackNames } from '@/app/lib/setup-words';

type ItemContentsProps = {
  data: MarketplaceItemDetail;
  isPhotoPack: boolean;
  isQuotePack: boolean;
  names: PackNames;
  providerName?: string;
};

function SectionHeading({ title, count, noun }: { title: string; count: number; noun: string }) {
  return (
    <div className="mb-6 embed:mb-4 flex items-baseline justify-between gap-4 border-b border-border pb-4 embed:pb-3">
      <h2 className="text-2xl font-bold embed:text-[17px] text-foreground">{title}</h2>
      <span className="plate-caption tabular">
        {count} {count === 1 ? noun : `${noun}s`}
      </span>
    </div>
  );
}

export function ItemContents({
  data,
  isPhotoPack,
  isQuotePack,
  names,
  providerName,
}: ItemContentsProps) {
  if (isPhotoPack) {
    if (data.photos && data.photos.length > 0) {
      return (
        <section>
          <PhotoGallery photos={data.photos} itemName={data.display_name} />
        </section>
      );
    }

    if (data.api_enabled) {
      return (
        <section>
          <h2 className="border-b border-border pb-4 embed:pb-3 text-2xl font-bold embed:text-[17px] text-foreground">
            Photos
          </h2>
          <p className="mt-6 max-w-xl text-sm text-muted-foreground">
            Photos are fetched live from the {providerName ?? 'provider'} API and are not previewed
            here.
          </p>
        </section>
      );
    }

    return <NoContentEmptyState />;
  }

  if (isQuotePack) {
    if (!data.quotes || data.quotes.length === 0) return <NoContentEmptyState />;

    return (
      <section>
        <SectionHeading title="Quotes" count={data.quotes.length} noun="quote" />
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
        What’s inside
      </h2>
      <SetupContents setup={setup} names={names} />
      <p className="mt-6 max-w-2xl text-sm text-muted-foreground">
        {data.setup
          ? 'Mue shows you what will change before you use it. Your notes, todos, name and location stay as they are, and you can go back.'
          : 'Everything can be changed after you add it.'}
      </p>
    </section>
  );
}

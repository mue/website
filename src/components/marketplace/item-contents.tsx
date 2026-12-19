import { PresetSettingsTable } from '@/components/marketplace/preset-settings-table';
import { QuotesTable } from '@/components/marketplace/quotes-table';
import { PhotoGallery } from '@/components/marketplace/photo-gallery';
import { NoContentEmptyState } from '@/components/marketplace/empty-state';

import type { MarketplaceItemDetail } from '@/lib/marketplace';

type ItemContentsProps = {
  data: MarketplaceItemDetail;
  isPhotoPack: boolean;
  isQuotePack: boolean;
  isPresetSettings: boolean;
  presetSettings: [string, unknown][];
  providerName?: string;
};

function SectionHeading({ title, count, noun }: { title: string; count: number; noun: string }) {
  return (
    <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-border pb-4">
      <h2 className="text-2xl font-bold text-foreground">{title}</h2>
      <span className="plate-caption tabular">
        {count} {count === 1 ? noun : `${noun}s`}
      </span>
    </div>
  );
}

/** Everything the pack holds, shown in full under the lead: no tabs to click through. */
export function ItemContents({
  data,
  isPhotoPack,
  isQuotePack,
  isPresetSettings,
  presetSettings,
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
          <h2 className="border-b border-border pb-4 text-2xl font-bold text-foreground">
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

  if (isPresetSettings) {
    return (
      <section className="space-y-10">
        {data.screenshot_url && (
          <figure className="overflow-hidden rounded-2xl ring-1 ring-border">
            <img
              src={data.screenshot_url}
              alt={`${data.display_name} preview`}
              loading="lazy"
              className="max-h-[36rem] w-full object-cover object-top"
            />
          </figure>
        )}
        {presetSettings.length > 0 ? (
          <div>
            <SectionHeading title="Settings" count={presetSettings.length} noun="setting" />
            <PresetSettingsTable settings={presetSettings} />
          </div>
        ) : (
          <NoContentEmptyState />
        )}
      </section>
    );
  }

  return null;
}

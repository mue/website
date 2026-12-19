import { PresetSettingsTable } from '@/app/(marketplace)/marketplace/_components/PresetSettingsTable';
import { QuotesTable } from '@/app/(marketplace)/marketplace/_components/QuotesTable';
import { PhotoGallery } from '@/app/(marketplace)/marketplace/_components/PhotoGallery';
import { NoContentEmptyState } from '@/app/(marketplace)/marketplace/_components/EmptyState';

import type { MarketplaceItemDetail } from '@/app/lib/marketplace';
import type { PresetSettingGroup } from '@/app/lib/preset-settings';

type ItemContentsProps = {
  data: MarketplaceItemDetail;
  isPhotoPack: boolean;
  isQuotePack: boolean;
  isPresetSettings: boolean;
  presetSettings: PresetSettingGroup[];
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
          <h2 className="border-b border-border pb-4 text-2xl font-bold text-foreground">Photos</h2>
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
    const count = presetSettings.reduce((n, group) => n + group.settings.length, 0);
    if (count === 0) return <NoContentEmptyState />;
    return (
      <section>
        <SectionHeading title="Settings" count={count} noun="setting" />
        <PresetSettingsTable groups={presetSettings} />
      </section>
    );
  }

  return null;
}

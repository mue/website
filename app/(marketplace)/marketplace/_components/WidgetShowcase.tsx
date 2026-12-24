'use client';

import { sitesOf, type Recipe } from '@mue/widget-kit/recipe';

import { LiveData } from '@/app/components/mue/LiveData';
import { OptionFields } from '@/app/components/mue/OptionFields';
import { useRecipePreview } from '@/app/components/mue/use-recipe-preview';
import { WidgetStage } from '@/app/components/mue/WidgetStage';
import type { WidgetSample } from '@/app/lib/marketplace';

type WidgetShowcaseProps = {
  recipe: Recipe;
  sample: WidgetSample | null;
  openedAt: number;
  name: string;
};

/** A custom widget drawn from its recipe, with its options to try. */
export function WidgetShowcase({ recipe, sample, openedAt, name }: WidgetShowcaseProps) {
  const preview = useRecipePreview(recipe, sample, openedAt);
  const options = recipe.options ?? [];

  return (
    <section
      aria-label={`Preview of ${name}`}
      className="overflow-hidden rounded-2xl bg-card ring-1 ring-border"
    >
      <WidgetStage
        card={preview.card}
        view={preview.needsLive ? null : preview.view}
        pictures={preview.live}
        empty={
          preview.loading
            ? 'Loading…'
            : preview.needsLive
              ? 'Show live data to see this one.'
              : 'There is nothing to show right now.'
        }
        className="min-h-80 sm:min-h-96"
      />

      {(preview.needsData || options.length > 0) && (
        <div className="grid gap-6 p-5 sm:p-6">
          {preview.needsData && (
            <LiveData
              sites={sitesOf(recipe)}
              live={preview.live}
              loading={preview.loading}
              failed={preview.failed}
              needsLive={preview.needsLive}
              savedOn={sample?.now}
              onStart={preview.goLive}
            />
          )}

          {options.length > 0 && (
            <div>
              <h2 className="mb-4 text-[17px] leading-[1.35] font-semibold tracking-[-0.01em] text-foreground">
                Try its options
              </h2>
              <OptionFields
                options={options}
                values={preview.options}
                onChange={preview.setOption}
              />
            </div>
          )}
        </div>
      )}
    </section>
  );
}

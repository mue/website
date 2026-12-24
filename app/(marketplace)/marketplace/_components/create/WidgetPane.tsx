'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { sitesOf, type Recipe } from '@mue/widget-kit/recipe';

import { LiveData } from '@/app/components/mue/LiveData';
import { OptionFields } from '@/app/components/mue/OptionFields';
import { SetupPicture } from '@/app/components/mue/SetupPicture';
import { useRecipePreview } from '@/app/components/mue/use-recipe-preview';
import { WidgetStage } from '@/app/components/mue/WidgetStage';

import { fieldId } from './Field';
import { FIRST_RECIPE, readRecipe, sampleKey, trimSample } from './pack';
import type { WidgetDraft } from './types';

const FALLBACK = JSON.parse(FIRST_RECIPE) as Recipe;

type WidgetPaneProps = {
  widget: WidgetDraft;
  onChange: (patch: Partial<WidgetDraft>) => void;
};

function RecipePane({ widget, onChange }: WidgetPaneProps) {
  const { recipe: found } = useMemo(() => readRecipe(widget.recipe), [widget.recipe]);

  // keeps the last one that worked in view while somebody types
  const [shown, setShown] = useState<Recipe>(found ?? FALLBACK);
  if (found && found !== shown) setShown(found);

  const [openedAt] = useState(() => Date.now());
  const key = sampleKey(shown);
  const sample = widget.sampleFor === key ? widget.sample : null;
  const preview = useRecipePreview(shown, sample, openedAt);
  const { fresh, needsLive } = preview;

  const isUsual = JSON.stringify([shown.data ?? {}, preview.options]) === key;
  const saved = useRef('');

  useEffect(() => {
    if (!fresh || !isUsual || saved.current === key + fresh.now) return;

    saved.current = key + fresh.now;
    onChange({ sample: trimSample(fresh), sampleFor: key });
  });

  const sites = sitesOf(shown);
  const options = shown.options ?? [];

  return (
    <>
      <div className="relative">
        <WidgetStage
          card={preview.card}
          view={needsLive ? null : preview.view}
          pictures={preview.live}
          empty={
            preview.loading
              ? 'Loading…'
              : needsLive
                ? 'Show live data to see it.'
                : 'Nothing to show yet.'
          }
          className="min-h-80"
        />
        {!found && (
          <p className="absolute inset-x-3 top-3 rounded-lg bg-card/95 px-3 py-2 text-center text-sm text-muted-foreground">
            This is how it last worked. Fix the recipe to see your changes.
          </p>
        )}
      </div>

      {(preview.needsData || options.length > 0) && (
        <div id={fieldId('sample')} className="flex flex-col gap-6 p-5">
          {preview.needsData && (
            <LiveData
              sites={sites}
              live={preview.live}
              loading={preview.loading}
              failed={preview.failed}
              needsLive={needsLive}
              savedOn={sample?.now}
              onStart={preview.goLive}
            />
          )}

          {options.length > 0 && (
            <OptionFields options={options} values={preview.options} onChange={preview.setOption} />
          )}
        </div>
      )}
    </>
  );
}

/** What the widget looks like, next to its recipe. */
export function WidgetPane(props: WidgetPaneProps) {
  const { items } = props.widget;

  return (
    <section
      aria-label="Preview"
      className="overflow-hidden rounded-xl bg-card ring-1 ring-border lg:max-h-full lg:overflow-y-auto"
    >
      {items ? (
        <SetupPicture setup={{ v: 1, widgets: items }} label="Where the widgets go" />
      ) : (
        <RecipePane {...props} />
      )}
    </section>
  );
}

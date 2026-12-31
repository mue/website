'use client';

import type { Recipe } from '@mue/widget-kit/recipe';

import { useRecipePreview } from '@/app/components/mue/use-recipe-preview';
import { WidgetStage } from '@/app/components/mue/WidgetStage';
import { useWords } from '@/app/lib/words/use-words';
import type { WidgetSample } from '@/app/lib/marketplace';

type WidgetShowcaseProps = {
  recipe: Recipe;
  sample: WidgetSample | null;
  openedAt: number;
  name: string;
};

export function WidgetShowcase({ recipe, sample, openedAt, name }: WidgetShowcaseProps) {
  const { say } = useWords();
  const preview = useRecipePreview(recipe, sample, openedAt);

  return (
    <section
      aria-label={say('discover.item.preview_of', { name })}
      className="overflow-hidden rounded-2xl bg-card ring-1 ring-border"
    >
      <WidgetStage
        card={preview.card}
        view={preview.needsLive ? null : preview.view}
        pictures={false}
        empty="Add it to Mue to see it."
        className="min-h-80 sm:min-h-96"
      />
    </section>
  );
}

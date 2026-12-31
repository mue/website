'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { IconName } from '@mue/widget-kit/recipe';
import { WidgetIcon } from '@mue/widget-kit/view';

import { Button } from '@/app/components/ui/Button';
import { SetupContents } from '@/app/components/mue/SetupContents';

import type { Example } from './examples';
import { IssueText, Section, fieldId, useCreator } from './Field';
import { LinkField } from './LinkField';
import { sampleKey } from './pack';
import { RecipeEditor } from './RecipeEditor';
import { recipeText } from './recipe-text';
import type { Draft, WidgetDraft } from './types';

type WidgetSectionProps = {
  draft: Draft;
  onChange: (patch: Partial<Draft>) => void;
};

export function WidgetSection({ draft, onChange }: WidgetSectionProps) {
  const { widget } = draft;
  const { issuesUnder } = useCreator();
  const [examples, setExamples] = useState<Example[]>([]);

  useEffect(() => {
    void import('./examples').then(({ EXAMPLES }) => setExamples(EXAMPLES));
  }, []);

  const change = (patch: Partial<WidgetDraft>) => onChange({ widget: { ...widget, ...patch } });

  return (
    <Section
      title={widget.items ? 'Ready-made widget' : 'Recipe'}
      aside={
        <Link
          href={'/docs/widgets/introduction' as any}
          target="_blank"
          className="text-sm font-medium text-brand-ink underline-offset-4 hover:underline"
        >
          Read the guide
        </Link>
      }
    >
      {widget.items ? (
        <div id={fieldId('items')} className="flex flex-col gap-5">
          <SetupContents
            setup={{ v: 1, widgets: widget.items }}
            contentNote="Everyone who adds the widget will get this. They can change it."
          />
          <IssueText path="items" />
          <Button
            variant="outline"
            size="sm"
            className="self-start"
            onClick={() => change({ items: null })}
          >
            Write a recipe instead
          </Button>
        </div>
      ) : (
        <>
          <div role="group" aria-label="Start from an example" className="flex flex-col gap-2.5">
            <p className="text-sm text-muted-foreground">
              Start from an example, then change it. This replaces what is below.
            </p>
            <div className="flex min-h-19 flex-wrap content-start gap-2">
              {examples.map((example) => (
                <Button
                  key={example.name}
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    change({
                      icon: example.icon,
                      recipe: `${recipeText(example.recipe)}\n`,
                      sample: example.sample,
                      sampleFor: example.sample ? sampleKey(example.recipe) : '',
                    })
                  }
                >
                  <WidgetIcon name={example.icon as IconName} />
                  {example.name}
                </Button>
              ))}
            </div>
          </div>

          <RecipeEditor
            value={widget.recipe}
            issues={issuesUnder('recipe')}
            onChange={(recipe) => change({ recipe })}
          />

          <details className="group rounded-xl p-4 ring-1 ring-border">
            <summary className="cursor-pointer text-sm font-medium">
              Share a widget you set up in Mue instead
            </summary>
            <div className="mt-4">
              <LinkField
                label="Paste its share link"
                hint="In Mue 8, right-click the widget and choose Share this widget. This makes a ready-made widget, such as a clock with your cities."
                onRead={({ widgets }) => {
                  if (!widgets?.length) return 'There are no widgets in this link.';
                  change({ items: widgets });
                }}
              />
            </div>
          </details>
        </>
      )}
    </Section>
  );
}

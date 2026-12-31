'use client';

import { useEffect, useState } from 'react';
import Link from '@/app/components/Link';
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
import { useI18n } from '@/app/lib/i18n/client';

type WidgetSectionProps = {
  draft: Draft;
  onChange: (patch: Partial<Draft>) => void;
};

export function WidgetSection({ draft, onChange }: WidgetSectionProps) {
  const { t } = useI18n();
  const { widget } = draft;
  const { issuesUnder } = useCreator();
  const [examples, setExamples] = useState<Example[]>([]);

  useEffect(() => {
    void import('./examples').then(({ EXAMPLES }) => setExamples(EXAMPLES));
  }, []);

  const change = (patch: Partial<WidgetDraft>) => onChange({ widget: { ...widget, ...patch } });

  return (
    <Section
      title={t(widget.items ? 'create.widget.ready' : 'create.widget.recipe')}
      aside={
        <Link
          href="/docs/widgets/introduction"
          target="_blank"
          className="text-sm font-medium text-brand-ink underline-offset-4 hover:underline"
        >
          {t('create.widget.guide')}
        </Link>
      }
    >
      {widget.items ? (
        <div id={fieldId('items')} className="flex flex-col gap-5">
          <SetupContents
            setup={{ v: 1, widgets: widget.items }}
            contentNote={t('create.widget.ready_note')}
          />
          <IssueText path="items" />
          <Button
            variant="outline"
            size="sm"
            className="self-start"
            onClick={() => change({ items: null })}
          >
            {t('create.widget.write')}
          </Button>
        </div>
      ) : (
        <>
          <div
            role="group"
            aria-label={t('create.widget.examples')}
            className="flex flex-col gap-2.5"
          >
            <p className="text-sm text-muted-foreground">{t('create.widget.examples_note')}</p>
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
              {t('create.widget.instead')}
            </summary>
            <div className="mt-4">
              <LinkField
                label={t('create.widget.link')}
                hint={t('create.widget.link_hint')}
                onRead={({ widgets }) => {
                  if (!widgets?.length) return t('create.widget.empty_link');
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

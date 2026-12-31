'use client';

import { useEffect, useRef } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

import { cn } from '@/app/lib/utils';

import { fieldId } from './Field';
import { REVEAL_EVENT, isUnder, type Issue } from './pack';
import { useI18n } from '@/app/lib/i18n/client';

type RecipeEditorProps = {
  value: string;
  issues: Issue[];
  onChange: (value: string) => void;
};

const MOST_SHOWN = 5;

export function RecipeEditor({ value, issues, onChange }: RecipeEditorProps) {
  const { t } = useI18n();
  const input = useRef<HTMLTextAreaElement>(null);
  const count = value.split('\n').length;
  const marked = new Set(issues.map(({ line }) => line));

  const goTo = (line: number) => {
    const area = input.current;
    if (!area) return;

    const start = value
      .split('\n')
      .slice(0, line - 1)
      .reduce((total, text) => total + text.length + 1, 0);
    const end = value.indexOf('\n', start);

    area.focus();
    area.setSelectionRange(start, end === -1 ? value.length : end);
  };

  const goToRef = useRef(goTo);
  const issuesRef = useRef(issues);

  useEffect(() => {
    goToRef.current = goTo;
    issuesRef.current = issues;
  });

  useEffect(() => {
    const reveal = (event: Event) => {
      const path = (event as CustomEvent<string>).detail;
      if (!isUnder(path, 'recipe')) return;

      const line = issuesRef.current.find((issue) => issue.path === path)?.line;
      if (line) requestAnimationFrame(() => goToRef.current(line));
    };

    window.addEventListener(REVEAL_EVENT, reveal);
    return () => window.removeEventListener(REVEAL_EVENT, reveal);
  }, []);

  return (
    <div className="overflow-hidden rounded-xl bg-card ring-1 ring-border focus-within:ring-2 focus-within:ring-ring">
      <div className="max-h-[32rem] overflow-auto">
        <div className="grid min-w-full grid-cols-[2.75rem_minmax(0,1fr)] py-3 font-mono text-[13px] leading-[1.6]">
          <ol aria-hidden className="tabular select-none pr-3 text-right text-muted-foreground/70">
            {Array.from({ length: count }, (_, index) => (
              <li key={index} className={cn(marked.has(index + 1) && 'font-bold text-destructive')}>
                {index + 1}
              </li>
            ))}
          </ol>

          <textarea
            ref={input}
            id={fieldId('recipe')}
            aria-label={t('create.recipe.label')}
            aria-invalid={issues.length > 0 || undefined}
            aria-describedby="recipe-check"
            value={value}
            onChange={({ target }) => onChange(target.value)}
            rows={count}
            wrap="off"
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            className="block w-full resize-none overflow-x-auto overflow-y-hidden bg-transparent pr-4 whitespace-pre text-foreground outline-hidden selection:bg-brand/35 selection:text-foreground [scrollbar-width:none] pointer-coarse:text-[16px]"
          />
        </div>
      </div>

      <div
        id="recipe-check"
        aria-live="polite"
        className="border-t border-border bg-muted/50 px-4 py-3 text-sm"
      >
        {issues.length === 0 ? (
          <p className="flex items-center gap-2 text-muted-foreground">
            <CheckCircle2 aria-hidden className="size-4 shrink-0 text-brand-ink" />
            {t('create.recipe.readable')}
          </p>
        ) : (
          <ul role="list" className="flex flex-col gap-2">
            {issues.slice(0, MOST_SHOWN).map(({ path, message, line }, index) => (
              <li key={`${path}-${index}`} className="flex gap-2">
                <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0 text-destructive" />
                <span className="min-w-0 wrap-anywhere">
                  {line && (
                    <button
                      type="button"
                      onClick={() => goTo(line)}
                      className="mr-1.5 font-semibold underline underline-offset-4 hover:text-brand-ink"
                    >
                      {t('create.recipe.line', { number: line })}
                    </button>
                  )}
                  {message}
                </span>
              </li>
            ))}

            {issues.length > MOST_SHOWN && (
              <li className="pl-6 text-muted-foreground">
                {t('create.recipe.more', { count: issues.length - MOST_SHOWN })}
              </li>
            )}
          </ul>
        )}
      </div>
    </div>
  );
}

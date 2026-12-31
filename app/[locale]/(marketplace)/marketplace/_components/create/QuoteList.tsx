'use client';

import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';

import { Button } from '@/app/components/ui/Button';
import { Input } from '@/app/components/ui/Input';
import { Textarea } from '@/app/components/ui/Textarea';
import { cn } from '@/app/lib/utils';

import { IssueText, Section, useCreator, useFieldEvents } from './Field';
import { uid } from './pack';
import type { Quote } from './types';
import { useI18n } from '@/app/lib/i18n/client';

type QuoteListProps = {
  quotes: Quote[];
  onChange: (quotes: Quote[]) => void;
};

function parseQuotes(text: string): Quote[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const match = /^(.*\S)\s+[—–-]\s+(.+)$/.exec(line);
      const quote = (match ? match[1] : line).replace(/^["“”']+|["“”']+$/g, '').trim();
      return { id: uid(), quote, author: match ? match[2].trim() : '' };
    });
}

function QuoteRow({
  quote,
  index,
  onUpdate,
  onRemove,
}: {
  quote: Quote;
  index: number;
  onUpdate: (patch: Partial<Quote>) => void;
  onRemove: () => void;
}) {
  const { t } = useI18n();
  const text = useFieldEvents(`quotes.${index}.quote`);
  const author = useFieldEvents(`quotes.${index}.author`);
  const hasError = useCreator()
    .issuesUnder(`quotes.${index}`)
    .some((i) => i.level === 'error');

  return (
    <li className="grid grid-cols-[1.75rem_minmax(0,1fr)_auto] gap-x-2 gap-y-2 py-3 first:pt-0">
      <span
        aria-hidden
        className={cn(
          'tabular mt-2 grid h-5 min-w-5 place-items-center justify-self-start rounded-full px-1.5 text-[11px] leading-none font-semibold',
          hasError ? 'bg-destructive text-white' : 'bg-secondary text-muted-foreground',
        )}
      >
        {index + 1}
      </span>
      <div className="flex min-w-0 flex-col gap-2">
        <Textarea
          {...text}
          aria-label={t('create.quotes.label', { number: index + 1 })}
          value={quote.quote}
          onChange={(e) => onUpdate({ quote: e.target.value })}
          rows={2}
          className="min-h-[60px] resize-y"
        />
        <Input
          {...author}
          aria-label={t('create.quotes.who', { number: index + 1 })}
          value={quote.author}
          onChange={(e) => onUpdate({ author: e.target.value })}
          placeholder={t('create.quotes.who_placeholder')}
          autoComplete="off"
          className="sm:max-w-72"
        />
        <IssueText path={`quotes.${index}.quote`} />
        <IssueText path={`quotes.${index}.author`} />
      </div>
      <Button
        variant="ghost"
        size="icon"
        className="mt-0.5 size-8 text-muted-foreground hover:text-destructive"
        onClick={onRemove}
        aria-label={t('create.quotes.remove', { number: index + 1 })}
      >
        <Trash2 />
      </Button>
    </li>
  );
}

export function QuoteList({ quotes, onChange }: QuoteListProps) {
  const { t } = useI18n();
  const [pasting, setPasting] = useState(quotes.length === 0);
  const [pasted, setPasted] = useState('');
  const parsed = parseQuotes(pasted);

  const addPasted = () => {
    if (!parsed.length) return;
    onChange([...quotes, ...parsed]);
    setPasted('');
    setPasting(false);
  };

  const addOne = () => {
    onChange([...quotes, { id: uid(), quote: '', author: '' }]);
    setPasting(false);
    requestAnimationFrame(() =>
      document.getElementById(`pack-quotes-${quotes.length}-quote`)?.focus(),
    );
  };

  return (
    <Section
      title={
        quotes.length
          ? t('create.quotes.title_counted', { count: quotes.length })
          : t('create.quotes.title')
      }
      aside={
        quotes.length > 0 && (
          <Button variant="outline" size="sm" onClick={() => setPasting((p) => !p)}>
            {t(pasting ? 'create.quotes.cancel' : 'create.quotes.paste')}
          </Button>
        )
      }
    >
      <IssueText path="quotes" />

      {pasting && (
        <div className="flex flex-col gap-3">
          <label htmlFor="paste-quotes" className="text-sm text-muted-foreground">
            {t('create.quotes.hint')}
          </label>
          <Textarea
            id="paste-quotes"
            value={pasted}
            onChange={(e) => setPasted(e.target.value)}
            rows={quotes.length === 0 ? 6 : 4}
            placeholder={t('create.quotes.example')}
          />
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm" onClick={addPasted} disabled={!parsed.length}>
              {parsed.length > 1
                ? t('create.quotes.add_many', { count: parsed.length })
                : t('create.quotes.add')}
            </Button>
            {quotes.length === 0 && (
              <Button size="sm" variant="ghost" onClick={addOne}>
                {t('create.quotes.one_at_a_time')}
              </Button>
            )}
          </div>
        </div>
      )}

      {quotes.length > 0 && (
        <>
          <ol className="flex flex-col divide-y divide-border">
            {quotes.map((quote, i) => (
              <QuoteRow
                key={quote.id}
                quote={quote}
                index={i}
                onUpdate={(patch) =>
                  onChange(quotes.map((q) => (q.id === quote.id ? { ...q, ...patch } : q)))
                }
                onRemove={() => onChange(quotes.filter((q) => q.id !== quote.id))}
              />
            ))}
          </ol>
          <Button variant="outline" size="sm" onClick={addOne} className="self-start">
            <Plus />
            {t('create.quotes.add')}
          </Button>
        </>
      )}
    </Section>
  );
}

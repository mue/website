import { Fragment } from 'react';

import { Check, Minus } from 'lucide-react';

import Logo from '@/app/components/Logo';

import { type Answer, COMPARE_GROUPS, PRODUCTS } from '@/app/lib/compare';
import { cn } from '@/app/lib/utils';

const mueColumn = 'bg-brand/[0.06] dark:bg-brand/[0.09]';

function AnswerMark({ answer, ours }: { answer: Answer; ours: boolean }) {
  if (typeof answer === 'string') {
    if (ours && answer === 'In Mue 8') {
      return (
        <span className="inline-flex items-center rounded-full bg-brand/15 px-2.5 py-0.5 text-xs font-semibold text-brand-ink">
          {answer}
        </span>
      );
    }

    return (
      <span
        className={cn(
          'tabular text-sm leading-snug',
          ours ? 'font-semibold text-foreground' : 'text-muted-foreground',
        )}
      >
        {answer}
      </span>
    );
  }

  if (!answer) {
    return (
      <span className="inline-grid size-6 place-items-center text-muted-foreground/45">
        <Minus className="size-4" strokeWidth={2.25} aria-hidden="true" />
        <span className="sr-only">No</span>
      </span>
    );
  }

  return (
    <span
      className={cn(
        'inline-grid size-6 place-items-center rounded-full',
        ours ? 'bg-brand text-ink' : 'bg-muted text-foreground/80',
      )}
    >
      <Check className="size-3.5" strokeWidth={2.75} aria-hidden="true" />
      <span className="sr-only">Yes</span>
    </span>
  );
}

export function CompareTable() {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      <div role="region" aria-label="Comparison" tabIndex={0} className="overflow-x-auto">
        <table className="w-full min-w-[46rem] table-fixed border-collapse text-center text-[0.9375rem]">
          <colgroup>
            <col className="w-40 sm:w-[30%]" />
            {PRODUCTS.map((name) => (
              <col key={name} />
            ))}
          </colgroup>

          <thead>
            <tr className="border-b border-border bg-muted/35">
              <th
                scope="col"
                className="sticky left-0 z-10 bg-card px-5 py-5 text-left font-caption text-xs font-medium tracking-wider text-muted-foreground uppercase sm:px-6"
              >
                <span className="sr-only">Feature</span>
              </th>

              {PRODUCTS.map((name, index) => (
                <th
                  key={name}
                  scope="col"
                  className={cn(
                    'px-4 py-5 text-base font-semibold',
                    index === 0
                      ? cn(mueColumn, 'text-foreground shadow-[inset_0_2px_0_0_var(--brand)]')
                      : 'text-muted-foreground',
                  )}
                >
                  <span className="inline-flex items-center gap-2 align-middle">
                    {index === 0 && <Logo className="size-6" aria-hidden="true" />}
                    {name}
                  </span>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {COMPARE_GROUPS.map(({ title, rows }, groupIndex) => (
              <Fragment key={title}>
                <tr className={cn('bg-muted/70', groupIndex > 0 && 'border-t border-border')}>
                  <th
                    scope="rowgroup"
                    className="sticky left-0 z-10 bg-muted/70 px-5 py-3.5 text-left text-sm font-bold text-brand-ink sm:px-6"
                  >
                    {title}
                  </th>
                  <td className="bg-brand/[0.11] dark:bg-brand/[0.14]" />
                  <td colSpan={PRODUCTS.length - 1} />
                </tr>

                {rows.map(({ label, answers }) => (
                  <tr
                    key={label}
                    className="border-t border-border/60 transition-colors hover:bg-muted/25"
                  >
                    <th
                      scope="row"
                      className="sticky left-0 z-10 bg-card px-5 py-3.5 text-left text-sm font-medium text-foreground sm:px-6"
                    >
                      {label}
                    </th>

                    {answers.map((answer, index) => (
                      <td
                        key={PRODUCTS[index]}
                        className={cn('px-4 py-3.5 text-balance', index === 0 && mueColumn)}
                      >
                        <AnswerMark answer={answer} ours={index === 0} />
                      </td>
                    ))}
                  </tr>
                ))}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

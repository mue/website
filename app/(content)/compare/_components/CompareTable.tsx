import { Fragment } from 'react';

import { Check, Minus } from 'lucide-react';

import Logo from '@/app/components/Logo';

import { type Answer, COMPARE_GROUPS, PRODUCTS } from '@/app/lib/compare';
import { cn } from '@/app/lib/utils';

const labelCell =
  'sticky left-0 z-10 bg-background py-4 pr-4 text-left font-medium text-foreground sm:pr-6';
const mueCell = 'border-x border-brand/40 bg-brand/[0.07]';

function AnswerMark({ answer, ours }: { answer: Answer; ours: boolean }) {
  if (typeof answer === 'string') {
    return (
      <span className={ours ? 'font-semibold text-foreground' : 'text-muted-foreground'}>
        {answer}
      </span>
    );
  }

  const Icon = answer ? Check : Minus;

  return (
    <span
      className={cn(
        'inline-grid size-7 place-items-center rounded-full',
        answer && ours && 'bg-brand text-ink',
        answer && !ours && 'bg-muted text-foreground',
        !answer && 'text-muted-foreground/60',
      )}
    >
      <Icon className="size-4" strokeWidth={2.5} aria-hidden="true" />
      <span className="sr-only">{answer ? 'Yes' : 'No'}</span>
    </span>
  );
}

export function CompareTable() {
  return (
    <div role="region" aria-label="Comparison" tabIndex={0} className="relative overflow-x-auto">
      <table className="w-full min-w-[46rem] table-fixed border-separate border-spacing-0 text-center text-[0.9375rem]">
        <colgroup>
          <col className="w-36 sm:w-[28%]" />
          {PRODUCTS.map((name) => (
            <col key={name} />
          ))}
        </colgroup>

        <thead>
          <tr>
            <td className="sticky left-0 z-10 bg-background" />

            {PRODUCTS.map((name, index) => (
              <th
                key={name}
                scope="col"
                className={cn(
                  'px-3 pt-6 pb-2 text-lg font-semibold',
                  index === 0 && cn(mueCell, 'rounded-t-xl border-t'),
                )}
              >
                <span className="inline-flex h-7 items-center gap-2.5 align-middle">
                  {index === 0 && <Logo className="size-7" aria-hidden="true" />}
                  {name}
                </span>
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {COMPARE_GROUPS.map(({ title, rows }, groupIndex) => {
            const lastGroup = groupIndex === COMPARE_GROUPS.length - 1;

            return (
              <Fragment key={title}>
                <tr>
                  <th
                    scope="rowgroup"
                    className={cn(
                      labelCell,
                      'pb-3 text-sm font-semibold text-brand-ink',
                      groupIndex === 0 ? 'pt-2' : 'pt-10',
                    )}
                  >
                    {title}
                  </th>
                  <td className={mueCell} />
                  <td colSpan={PRODUCTS.length - 1} />
                </tr>

                {rows.map(({ label, answers }, rowIndex) => {
                  const last = lastGroup && rowIndex === rows.length - 1;

                  return (
                    <tr key={label}>
                      <th scope="row" className={cn(labelCell, 'border-t border-t-border')}>
                        {label}
                      </th>

                      {answers.map((answer, index) => (
                        <td
                          key={PRODUCTS[index]}
                          className={cn(
                            'border-t border-t-border px-3 py-4 text-balance',
                            index === 0 && mueCell,
                            index === 0 && last && 'rounded-b-xl border-b',
                          )}
                        >
                          <AnswerMark answer={answer} ours={index === 0} />
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

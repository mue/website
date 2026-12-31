import { Fragment } from 'react';

import { Check, Minus } from 'lucide-react';

import Logo from '@/app/components/Logo';

import { type Answer, COMPARE_GROUPS, PRODUCTS, sayAnswer } from '@/app/lib/compare';
import type { Translate } from '@/app/lib/i18n/translate';
import { cn } from '@/app/lib/utils';
import { getI18n } from '@/app/lib/i18n/server';

const mueColumn = 'bg-brand/[0.06] dark:bg-brand/[0.09]';

function AnswerMark({ answer, ours, t }: { answer: Answer; ours: boolean; t: Translate }) {
  if (typeof answer !== 'boolean') {
    return (
      <span
        className={cn(
          'tabular text-sm leading-snug',
          ours ? 'font-semibold text-foreground' : 'text-muted-foreground',
        )}
      >
        {sayAnswer(answer, t)}
      </span>
    );
  }

  if (!answer) {
    return (
      <span className="inline-grid size-6 place-items-center text-muted-foreground/45">
        <Minus className="size-4" strokeWidth={2.25} aria-hidden="true" />
        <span className="sr-only">{t('compare.no')}</span>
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
      <span className="sr-only">{t('compare.yes')}</span>
    </span>
  );
}

export async function CompareTable() {
  const { t } = await getI18n();

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      <div role="region" aria-label={t('compare.table')} tabIndex={0} className="overflow-x-auto">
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
                <span className="sr-only">{t('compare.feature')}</span>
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
            {COMPARE_GROUPS.map(({ id: group, rows }, groupIndex) => (
              <Fragment key={group}>
                <tr className={cn('bg-muted/70', groupIndex > 0 && 'border-t border-border')}>
                  <th
                    scope="rowgroup"
                    className="sticky left-0 z-10 bg-muted/70 px-5 py-3.5 text-left text-sm font-bold text-brand-ink sm:px-6"
                  >
                    {t(`compare.groups.${group}`)}
                  </th>
                  <td className="bg-brand/[0.11] dark:bg-brand/[0.14]" />
                  <td colSpan={PRODUCTS.length - 1} />
                </tr>

                {rows.map(({ id, answers }) => (
                  <tr
                    key={id}
                    className="border-t border-border/60 transition-colors hover:bg-muted/25"
                  >
                    <th
                      scope="row"
                      className="sticky left-0 z-10 bg-card px-5 py-3.5 text-left text-sm font-medium text-foreground sm:px-6"
                    >
                      {t(`compare.rows.${id}`)}
                    </th>

                    {answers.map((answer, index) => (
                      <td
                        key={PRODUCTS[index]}
                        className={cn('px-4 py-3.5 text-balance', index === 0 && mueColumn)}
                      >
                        <AnswerMark answer={answer} ours={index === 0} t={t} />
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

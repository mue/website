'use client';

import Link from '@/app/components/Link';

import { nudgeStyles } from '@mue/ui/motion-styles';
import { ArrowRight, Plus } from 'lucide-react';

import { Button } from '@/app/components/ui/Button';

import { cn } from '@/app/lib/utils';
import { T, useI18n } from '@/app/lib/i18n/client';
import type { MessageKey } from '@/app/lib/i18n/translate';

const link = 'font-medium text-foreground underline underline-offset-4';

function more(href: string, id: MessageKey) {
  return (
    <Link href={href} className={link}>
      <T id={id} />
    </Link>
  );
}

const questions = [
  { id: 'free' },
  { id: 'account' },
  { id: 'try', values: { demo: more('/demo', 'home.questions.try.demo') } },
  {
    id: 'minimal',
    values: { setups: more('/blog/new-tab-ideas', 'home.questions.minimal.setups') },
  },
  { id: 'different', values: { compare: more('/compare', 'home.questions.different.compare') } },
] as const;

export function Questions() {
  const { t } = useI18n();

  return (
    <section aria-labelledby="questions" className="border-t border-border py-24 sm:py-32">
      <div className="mx-auto w-full max-w-3xl px-6">
        <h2
          id="questions"
          className="font-display text-center text-[2.5rem] text-balance sm:text-6xl"
        >
          {t('home.questions.title')}
        </h2>

        <div className="mt-12 flex flex-col gap-3 sm:mt-16">
          {questions.map(({ id, ...question }, index) => (
            <details
              key={id}
              name="questions"
              open={index === 0}
              className="group rounded-xl bg-card shadow-[0_0_0_1px_var(--border)] [interpolate-size:allow-keywords] details-content:h-0 details-content:overflow-clip details-content:opacity-0 details-content:transition-[height,opacity,content-visibility] details-content:transition-discrete details-content:duration-300 details-content:ease-out-expo motion-reduce:details-content:transition-none open:details-content:h-auto open:details-content:opacity-100"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-xl px-5 py-5 text-lg font-semibold transition-colors hover:bg-muted/60 sm:px-7 [&::-webkit-details-marker]:hidden">
                {t(`home.questions.${id}.question`)}
                <Plus
                  className="size-5 shrink-0 text-muted-foreground transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </summary>

              <p className="px-5 pb-6 text-pretty text-muted-foreground sm:px-7 sm:pr-16">
                <T
                  id={`home.questions.${id}.answer`}
                  values={'values' in question ? question.values : undefined}
                />
              </p>
            </details>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Button variant="outline" asChild>
            <Link href="/docs/faq">
              {t('home.questions.read_faq')}{' '}
              <ArrowRight className={cn('h-4 w-4', nudgeStyles.forward)} />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

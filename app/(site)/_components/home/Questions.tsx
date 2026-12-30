import type { ReactNode } from 'react';
import Link from 'next/link';

import { nudgeStyles } from '@mue/ui/motion-styles';
import { ArrowRight, Plus } from 'lucide-react';

import { Button } from '@/app/components/ui/Button';

import { cn } from '@/app/lib/utils';

const link = 'font-medium text-foreground underline underline-offset-4';

const questions: [question: string, answer: ReactNode][] = [
  [
    'Is it really free?',
    'Yes, Mue is completely free to use. It also contains no advertising, tracking or paid features.',
  ],
  ['Do I need an account?', 'No. Your settings, notes and tasks stay in your browser.'],
  [
    'Can I try it before I install it?',
    <>
      Yes. The{' '}
      <Link href="/demo" className={link}>
        demo
      </Link>{' '}
      allows you to try Mue in your browser without installing it.
    </>,
  ],
  [
    'Can I make it minimalist?',
    <>
      Yes. For example, you can turn off everything but the clock, or keep only the photo. Here are{' '}
      <Link href={'/blog/new-tab-ideas' as any} className={link}>
        six setups to copy
      </Link>
      .
    </>,
  ],
  [
    'How is it different from Momentum or Bonjourr?',
    <>
      Unlike Momentum, Mue is completely free to use. It is also actively maintained. See them{' '}
      <Link href="/compare" className={link}>
        side by side
      </Link>
      .
    </>,
  ],
];

export function Questions() {
  return (
    <section aria-labelledby="questions" className="border-t border-border py-24 sm:py-32">
      <div className="mx-auto w-full max-w-3xl px-6">
        <h2
          id="questions"
          className="font-display text-center text-[2.5rem] text-balance sm:text-6xl"
        >
          Common questions
        </h2>

        <div className="mt-12 flex flex-col gap-3 sm:mt-16">
          {questions.map(([question, answer], index) => (
            <details
              key={question}
              name="questions"
              open={index === 0}
              className="group rounded-xl bg-card shadow-[0_0_0_1px_var(--border)] [interpolate-size:allow-keywords] details-content:h-0 details-content:overflow-clip details-content:opacity-0 details-content:transition-[height,opacity,content-visibility] details-content:transition-discrete details-content:duration-300 details-content:ease-out-expo motion-reduce:details-content:transition-none open:details-content:h-auto open:details-content:opacity-100"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-xl px-5 py-5 text-lg font-semibold transition-colors hover:bg-muted/60 sm:px-7 [&::-webkit-details-marker]:hidden">
                {question}
                <Plus
                  className="size-5 shrink-0 text-muted-foreground transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </summary>

              <p className="px-5 pb-6 text-pretty text-muted-foreground sm:px-7 sm:pr-16">
                {answer}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Button variant="outline" asChild>
            <Link href={'/docs/faq' as any}>
              Read full FAQ <ArrowRight className={cn('h-4 w-4', nudgeStyles.forward)} />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

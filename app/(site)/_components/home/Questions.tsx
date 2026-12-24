import type { ReactNode } from 'react';
import Link from 'next/link';

const link = 'font-medium text-foreground underline underline-offset-4';

const questions: [question: string, answer: ReactNode][] = [
  [
    'What is Mue?',
    <>
      A browser extension that replaces your new tab page. Instead of a search box and shortcuts,
      you see a photo, the time, a quote and the widgets you choose.{' '}
      <Link href="/about" className={link}>
        More about Mue
      </Link>
    </>,
  ],
  [
    'Is it free?',
    'Yes, all of it. There is no paid version, no trial and no advertising in the extension.',
  ],
  ['Do I need an account?', 'No. Mue has no accounts. Your settings stay in your browser.'],
  [
    'Can I make it minimalist?',
    <>
      Yes. Turn off everything but the clock, or keep only the photo.{' '}
      <Link href="/guides/new-tab-ideas" className={link}>
        See ideas for minimalist and aesthetic pages
      </Link>
    </>,
  ],
  [
    'Can I try it without installing anything?',
    <>
      Yes, the{' '}
      <Link href="/demo" className={link}>
        demo
      </Link>{' '}
      is the real thing and runs in a normal tab.
    </>,
  ],
  [
    'How is it different from Momentum or Bonjourr?',
    <>
      Mue is free where Momentum charges, and has photo and quote packs made by other people. Both
      of the others do some things better.{' '}
      <Link href="/compare" className={link}>
        Compare them
      </Link>
    </>,
  ],
];

export function Questions() {
  return (
    <section aria-labelledby="questions" className="border-t border-border py-24 sm:py-32">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 lg:grid-cols-[1fr_2fr] lg:px-12">
        <h2 id="questions" className="font-display text-[2.25rem] text-balance sm:text-5xl">
          Good questions
        </h2>

        <dl className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {questions.map(([question, answer]) => (
            <div key={question}>
              <dt className="text-lg font-semibold">{question}</dt>
              <dd className="mt-2 text-muted-foreground">{answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

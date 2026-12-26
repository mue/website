import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';

import { nudgeStyles } from '@mue/ui/motion-styles';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

import { CompareTable } from '@/app/(content)/compare/_components/CompareTable';
import { BreadcrumbJsonLd } from '@/app/components/JsonLd';
import { Button } from '@/app/components/ui/Button';

import {
  ALSO_GOOD,
  BEST_FOR,
  COMPARE_CHECKED,
  COMPARE_DESCRIPTION,
  COMPARE_HEADING,
  COMPARE_SOURCES,
  COMPARE_TITLE,
} from '@/app/lib/compare';
import { OG_DEFAULTS, SITE_URL } from '@/app/lib/constants/site';
import { markdownAlternate } from '@/app/lib/markdown';
import { cn, formatDate } from '@/app/lib/utils';

export const metadata: Metadata = {
  title: `${COMPARE_TITLE} | Mue`,
  description: COMPARE_DESCRIPTION,
  alternates: { canonical: '/compare', ...markdownAlternate('/compare') },
  openGraph: {
    ...OG_DEFAULTS,
    title: COMPARE_TITLE,
    description: COMPARE_DESCRIPTION,
    url: '/compare',
  },
};

const REPORT_URL =
  'https://github.com/mue/website/issues/new?title=' +
  encodeURIComponent('Mistake on the comparison page');

const card =
  'group flex h-full flex-col rounded-xl bg-muted/60 p-6 transition-colors hover:bg-muted';

function OutLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="font-medium text-foreground underline underline-offset-4"
    >
      {children}
    </a>
  );
}

function Suggestion({ name, reason, href }: (typeof BEST_FOR)[number]) {
  const external = href.startsWith('http');
  const Arrow = external ? ArrowUpRight : ArrowRight;

  const body = (
    <>
      <span className="flex items-center justify-between gap-2 text-lg font-semibold">
        {name}
        <Arrow
          className={cn(
            'size-4 text-muted-foreground group-hover:text-foreground',
            nudgeStyles[external ? 'out' : 'forward'],
          )}
          aria-hidden="true"
        />
      </span>
      <span className="mt-2 text-[0.9375rem] text-pretty text-muted-foreground">{reason}</span>
    </>
  );

  return external ? (
    <a href={href} target="_blank" rel="noreferrer" className={card}>
      {body}
    </a>
  ) : (
    <Link href="/download" className={card}>
      {body}
    </Link>
  );
}

export default function ComparePage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 pt-16 pb-24 sm:pt-24 sm:pb-32 lg:px-12">
      <BreadcrumbJsonLd
        items={[
          { position: 1, name: 'Home', item: `${SITE_URL}/` },
          { position: 2, name: 'Compare', item: `${SITE_URL}/compare` },
        ]}
      />

      <header className="mx-auto max-w-2xl text-center">
        <h1 className="font-display text-[2.75rem] text-balance sm:text-6xl lg:text-7xl">
          {COMPARE_HEADING}
        </h1>
        <p className="mt-6 text-lg text-pretty text-muted-foreground">{COMPARE_DESCRIPTION}</p>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          <Button size="lg" asChild>
            <Link href="/download">Download Mue</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/demo">Try the demo</Link>
          </Button>
        </div>
      </header>

      <div className="mt-16">
        <CompareTable />
      </div>

      <section aria-labelledby="suits-you" className="mt-24">
        <h2 id="suits-you" className="font-display text-3xl sm:text-4xl">
          Which one suits you?
        </h2>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BEST_FOR.map((suggestion) => (
            <li key={suggestion.name}>
              <Suggestion {...suggestion} />
            </li>
          ))}
        </ul>

        <p className="mt-6 text-muted-foreground">
          <OutLink href={ALSO_GOOD[0].href}>{ALSO_GOOD[0].name}</OutLink> and{' '}
          <OutLink href={ALSO_GOOD[1].href}>{ALSO_GOOD[1].name}</OutLink> are good too, if you want
          a dashboard full of widgets.
        </p>
      </section>

      <p className="mt-16 border-t border-border pt-6 text-sm text-pretty text-muted-foreground">
        We make Mue, and have no connection to the others. Checked on{' '}
        <time dateTime={COMPARE_CHECKED}>{formatDate(COMPARE_CHECKED)}</time> in the Chrome Web
        Store,{' '}
        {COMPARE_SOURCES.map(({ name, href }, index) => (
          <span key={href}>
            {index > 0 && (index === COMPARE_SOURCES.length - 1 ? ' and ' : ', ')}
            <OutLink href={href}>{name}</OutLink>
          </span>
        ))}
        . Is something wrong? <OutLink href={REPORT_URL}>Tell us</OutLink>.
      </p>
    </div>
  );
}

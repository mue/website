import type { ReactNode } from 'react';
import Link from '@/app/components/Link';

import { nudgeStyles } from '@mue/ui/motion-styles';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

import { CompareTable } from '@/app/[locale]/(content)/compare/_components/CompareTable';
import { BreadcrumbJsonLd } from '@/app/components/JsonLd';
import { Button } from '@/app/components/ui/Button';

import { BEST_FOR, COMPARE_CHECKED, COMPARE_SOURCES } from '@/app/lib/compare';
import { OG_DEFAULTS, SITE_URL } from '@/app/lib/constants/site';
import { markdownAlternate } from '@/app/lib/markdown';
import { cn, formatDate } from '@/app/lib/utils';
import { T } from '@/app/lib/i18n/client';
import { getI18n } from '@/app/lib/i18n/server';
import { localizedMetadata } from '@/app/lib/i18n/metadata';

export function generateMetadata() {
  return localizedMetadata('/compare', (t) => {
    const title = t('compare.meta.title');
    const description = t('compare.meta.description');

    return {
      title: t('compare.meta.page', { title }),
      description,
      alternates: markdownAlternate('/compare'),
      openGraph: { ...OG_DEFAULTS, title, description, url: '/compare' },
    };
  });
}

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
      className="font-medium text-foreground underline decoration-foreground/35 underline-offset-4 transition-colors hover:text-brand-ink hover:decoration-brand"
    >
      {children}
    </a>
  );
}

type SuggestionProps = { name: string; reason: string; href: string };

function Suggestion({ name, reason, href }: SuggestionProps) {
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

export default async function ComparePage() {
  const { t, locale, href } = await getI18n();

  return (
    <div className="mx-auto w-full max-w-6xl px-6 pt-16 pb-24 sm:pt-24 sm:pb-32 lg:px-12">
      <BreadcrumbJsonLd
        items={[
          { position: 1, name: t('compare.breadcrumb.home'), item: `${SITE_URL}${href('/')}` },
          {
            position: 2,
            name: t('compare.breadcrumb.compare'),
            item: `${SITE_URL}${href('/compare')}`,
          },
        ]}
      />

      <header className="mx-auto max-w-4xl text-center">
        <h1 className="font-display text-4xl text-balance sm:text-5xl lg:text-6xl">
          {t('compare.heading')}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-pretty text-muted-foreground">
          {t('compare.meta.description')}
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          <Button size="lg" asChild>
            <Link href="/download">{t('compare.download')}</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/demo">{t('compare.demo')}</Link>
          </Button>
        </div>
      </header>

      <div className="mt-16">
        <CompareTable />
      </div>

      <section aria-labelledby="suits-you" className="mt-24">
        <h2 id="suits-you" className="font-display text-3xl sm:text-4xl">
          {t('compare.pick')}
        </h2>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BEST_FOR.map(({ id, ...suggestion }) => (
            <li key={id}>
              <Suggestion {...suggestion} reason={t(`compare.best.${id}`)} />
            </li>
          ))}
        </ul>
      </section>

      <footer className="mt-16 flex flex-col gap-4 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:items-start sm:justify-between sm:gap-8">
        <div className="space-y-1.5">
          <p className="text-pretty">
            <T
              id="compare.checked"
              values={{
                date: <time dateTime={COMPARE_CHECKED}>{formatDate(COMPARE_CHECKED, locale)}</time>,
              }}
            />
          </p>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>{t('compare.sources')}</span>
            {COMPARE_SOURCES.map(({ id, href }, index) => (
              <span key={href} className="inline-flex items-center gap-2">
                {index > 0 && (
                  <span aria-hidden="true" className="text-muted-foreground/40">
                    ·
                  </span>
                )}
                <OutLink href={href}>{t(`compare.source_names.${id}`)}</OutLink>
              </span>
            ))}
          </p>
        </div>

        <a
          href={REPORT_URL}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex shrink-0 items-center gap-1.5 font-medium text-foreground transition-colors hover:text-brand-ink"
        >
          {t('compare.mistake')}
          <ArrowUpRight className={cn('size-4', nudgeStyles.out)} aria-hidden="true" />
        </a>
      </footer>
    </div>
  );
}

'use client';

import { nudgeStyles } from '@mue/ui/motion-styles';
import { cn } from '@/app/lib/utils';
import Link from '@/app/components/Link';

import { ArrowUpRight } from 'lucide-react';

import { Button } from '@/app/components/ui/Button';
import { useI18n } from '@/app/lib/i18n/client';

const DEMO_URL = 'https://demo.muetab.com?nointro=true';

export function DemoPage() {
  const { t } = useI18n();

  return (
    <div className="mx-auto w-full max-w-7xl px-6 pt-16 pb-24 sm:pt-24 sm:pb-32 lg:px-12">
      <header className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div className="max-w-2xl">
          <h1 className="font-display text-[2.75rem] text-balance sm:text-6xl">
            {t('demo.title')}
          </h1>
          <p className="mt-4 text-base text-pretty text-muted-foreground sm:text-lg">
            {t('demo.description')}
          </p>
        </div>

        <Button asChild variant="outline">
          <a href={DEMO_URL} target="_blank" rel="noreferrer">
            {t('demo.new_tab')}
            <ArrowUpRight className={cn('size-4', nudgeStyles.out)} />
          </a>
        </Button>
      </header>

      <div className="relative mt-10 h-[75svh] max-h-[720px] w-full overflow-hidden rounded-xl bg-muted shadow-2xl shadow-black/20 lg:aspect-video lg:h-auto lg:max-h-none">
        <iframe
          src={DEMO_URL}
          title={t('demo.frame')}
          className="absolute inset-0 h-full w-full"
          allow="fullscreen"
          loading="lazy"
        />
      </div>

      <section
        aria-labelledby="demo-cta"
        className="mt-16 flex flex-col gap-6 rounded-xl bg-muted/60 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
      >
        <div>
          <h2 id="demo-cta" className="text-lg font-semibold">
            {t('demo.like.title')}
          </h2>
          <p className="mt-1 text-[0.9375rem] text-muted-foreground">
            {t('demo.like.description')}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap gap-2">
          <Button asChild>
            <Link href="/download">{t('demo.like.download')}</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/docs">{t('demo.like.docs')}</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

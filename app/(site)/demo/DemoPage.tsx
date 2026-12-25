'use client';

import { nudgeStyles } from '@mue/ui/motion-styles';
import { cn } from '@/app/lib/utils';
import Link from 'next/link';

import { ArrowUpRight } from 'lucide-react';

import { Button } from '@/app/components/ui/Button';

const DEMO_URL = 'https://demo.muetab.com?nointro=true';

export function DemoPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-6 pt-16 pb-24 sm:pt-24 sm:pb-32 lg:px-12">
      <header className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div className="max-w-2xl">
          <h1 className="font-display text-[2.75rem] text-balance sm:text-6xl">Try Mue</h1>
          <p className="mt-4 text-base text-pretty text-muted-foreground sm:text-lg">
            The real thing, running right here. Open the settings in the top right corner to make it
            yours.
          </p>
        </div>

        <Button asChild variant="outline">
          <a href={DEMO_URL} target="_blank" rel="noreferrer">
            Open in new tab
            <ArrowUpRight className={cn('size-4', nudgeStyles.out)} />
          </a>
        </Button>
      </header>

      <div className="relative mt-10 h-[75svh] max-h-[720px] w-full overflow-hidden rounded-xl bg-muted shadow-2xl shadow-black/20 lg:aspect-video lg:h-auto lg:max-h-none">
        <iframe
          src={DEMO_URL}
          title="Mue demo"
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
            Like what you see?
          </h2>
          <p className="mt-1 text-[0.9375rem] text-muted-foreground">
            Install Mue as your new tab page and get a fresh one every day.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap gap-2">
          <Button asChild>
            <Link href="/download">Download Mue</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/docs">Read the docs</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

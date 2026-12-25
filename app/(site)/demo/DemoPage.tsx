'use client';

import { nudgeStyles } from '@mue/ui/motion-styles';
import { cn } from '@/app/lib/utils';
import { useEffect, useState } from 'react';
import Link from 'next/link';

import { ArrowUpRight, Monitor } from 'lucide-react';

import { Button } from '@/app/components/ui/Button';
import { SendToComputer } from '@/app/components/SendToComputer';

const DEMO_URL = 'https://demo.muetab.com?nointro=true';

function isMobileDevice(): boolean {
  if (typeof window === 'undefined') return false;
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

export function DemoPage() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(isMobileDevice());
  }, []);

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

        {!isMobile && (
          <Button asChild variant="outline" className="hidden lg:inline-flex">
            <a href={DEMO_URL} target="_blank" rel="noreferrer">
              Open in new tab
              <ArrowUpRight className={cn('size-4', nudgeStyles.out)} />
            </a>
          </Button>
        )}
      </header>

      <div
        className={`mt-10 flex flex-col items-center gap-4 rounded-xl bg-muted/60 px-6 py-16 text-center ${isMobile ? '' : 'lg:hidden'}`}
      >
        <Monitor className="size-8 text-muted-foreground" />
        <div>
          <p className="font-semibold">Best on a computer</p>
          <p className="mt-1 text-[0.9375rem] text-muted-foreground">
            The demo is made for desktop browsers. Visit on your computer to try it out.
          </p>
        </div>
        {isMobile && <SendToComputer />}
      </div>

      {!isMobile && (
        <div className="relative mt-10 hidden aspect-video w-full overflow-hidden rounded-xl bg-muted shadow-2xl shadow-black/20 lg:block">
          <iframe
            src={DEMO_URL}
            title="Mue demo"
            className="absolute inset-0 h-full w-full"
            allow="fullscreen"
            loading="lazy"
          />
        </div>
      )}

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

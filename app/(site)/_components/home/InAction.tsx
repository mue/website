'use client';

import { nudgeStyles } from '@mue/ui/motion-styles';
import { cn } from '@/app/lib/utils';
import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

import Logo from '@/app/components/Logo';
import { Button } from '@/app/components/ui/Button';
import { FadeImage } from '@/app/components/ui/FadeImage';
import type { ShowcaseItem } from '@/app/lib/showcase';

export function InAction({ setups }: { setups: ShowcaseItem[] }) {
  const [index, setIndex] = React.useState(0);
  const current = setups[index];
  const go = (step: number) => setIndex((i) => (i + step + setups.length) % setups.length);

  const arrowButton =
    'grid h-12 w-12 place-items-center rounded-full bg-black/60 text-white backdrop-blur-md transition-[background-color,scale] hover:bg-black/80 active:scale-95 sm:h-14 sm:w-14';

  return (
    <section
      className="dark bg-black py-24 text-foreground sm:py-32"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(-1);
        if (e.key === 'ArrowRight') go(1);
      }}
    >
      <div className="mx-auto w-full max-w-6xl px-6 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="font-display text-[2.25rem] sm:text-5xl">See Mue in action</h2>
            <p className="mt-4 max-w-xl text-lg text-muted-foreground">
              Explore creative setups from our users. Each tab is a unique expression of how Mue can
              be customised.
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/showcase">
              View the showcase <ArrowRight className={cn('h-4 w-4', nudgeStyles.forward)} />
            </Link>
          </Button>
        </div>

        <figure className="mt-12 overflow-hidden rounded-xl bg-[#1b1b1b] shadow-[0_40px_80px_-32px_rgb(0_0_0/80%)]">
          <div aria-hidden="true" className="flex h-10 items-end gap-3 px-3">
            <span className="flex gap-1.5 self-center pr-2">
              {[0, 1, 2].map((dot) => (
                <span key={dot} className="h-2.5 w-2.5 rounded-full bg-white/15" />
              ))}
            </span>
            <span className="flex h-8 w-48 items-center gap-2 rounded-t-lg bg-[#2a2a2a] px-3 text-xs text-white/80">
              <Logo className="h-3.5 w-3.5 shrink-0" />
              New Tab
            </span>
          </div>

          <div className="relative aspect-[19/10] bg-black">
            {setups.map((s, i) => (
              <Image
                key={s.id}
                src={s.imageUrl}
                alt={i === index ? `${s.author}'s Mue setup: ${s.description}` : ''}
                aria-hidden={i !== index}
                fill
                sizes="(min-width: 72rem) 72rem, 100vw"
                loading={i === 0 ? 'eager' : 'lazy'}
                className={`object-contain transition-[opacity,filter,scale] duration-700 ease-out-expo motion-reduce:transition-none ${
                  i === index ? 'scale-100 opacity-100 blur-none' : 'scale-[1.02] opacity-0 blur-sm'
                }`}
              />
            ))}

            <div data-js-only className="absolute inset-y-0 left-0 flex items-center pl-3 sm:pl-5">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous setup"
                className={arrowButton}
              >
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>

            <div data-js-only className="absolute inset-y-0 right-0 flex items-center pr-3 sm:pr-5">
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next setup"
                className={arrowButton}
              >
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
          </div>
        </figure>

        <div
          aria-live="polite"
          className="mt-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2"
        >
          <p className="min-w-0 text-lg">
            <span className="font-semibold">{current.author}</span>
            <span className="text-muted-foreground"> - {current.description}</span>
          </p>
          <p className="tabular text-sm text-muted-foreground">
            {index + 1} of {setups.length}
          </p>
        </div>

        <ul className="mt-7 grid grid-cols-4 gap-2 py-1 sm:grid-cols-7 sm:gap-3">
          {setups.map((s, i) => (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show ${s.author}'s setup`}
                aria-current={i === index}
                className={`block w-full overflow-hidden rounded-lg transition-[opacity,box-shadow] duration-300 ${
                  i === index
                    ? 'opacity-100 shadow-[0_0_0_2px_var(--brand)]'
                    : 'opacity-45 hover:opacity-90'
                }`}
              >
                <FadeImage
                  src={s.imageUrl}
                  alt=""
                  width={1900}
                  height={1000}
                  sizes="(min-width: 640px) 10rem, 25vw"
                  className="aspect-[19/10] h-auto w-full object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

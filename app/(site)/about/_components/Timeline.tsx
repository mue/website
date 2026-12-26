'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { nudgeStyles } from '@mue/ui/motion-styles';
import { ArrowRight, House } from 'lucide-react';

import { BrowserFrame } from '@/app/(site)/_components/BrowserFrame';
import { FadeImage } from '@/app/components/ui/FadeImage';

import { cn } from '@/app/lib/utils';

import { type Milestone, timeline } from '../timeline';

const MIDDLE_OF_SCREEN = '-50% 0px -50% 0px';

function frameOf({ tab, icon }: Milestone) {
  if (icon === 'none') return { tab, icon: null };
  if (icon === 'house') return { tab, icon: <House className="size-3.5 fill-current" /> };

  return { tab };
}

function useCurrentMilestone() {
  const list = useRef<HTMLOListElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const items = [...(list.current?.children ?? [])];

    const observer = new IntersectionObserver(
      (entries) => {
        const reached = entries.find((entry) => entry.isIntersecting);
        if (reached) setCurrent(items.indexOf(reached.target));
      },
      { rootMargin: MIDDLE_OF_SCREEN },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return { list, current };
}

function Screen({ current }: { current: number }) {
  return (
    <div className="hidden lg:block">
      <div className="sticky top-[max(6rem,calc(50svh-13rem))]">
        <BrowserFrame
          {...frameOf(timeline[current])}
          className="shadow-[0_0_0_1px_var(--border),0_40px_80px_-40px_rgb(0_0_0/60%)]"
        >
          {timeline.map(({ id, image, alt }, index) => (
            <Image
              key={id}
              src={image}
              alt={index === current ? alt : ''}
              aria-hidden={index !== current}
              fill
              sizes="42rem"
              loading={Math.abs(index - current) < 2 ? 'eager' : 'lazy'}
              className={cn(
                'object-cover transition-opacity duration-500 motion-reduce:transition-none',
                index === current ? 'opacity-100' : 'opacity-0',
              )}
            />
          ))}
        </BrowserFrame>

        <nav aria-label="Jump to a year" className="mt-6">
          <ol className="grid auto-cols-fr grid-flow-col gap-1.5">
            {timeline.map(({ id, year, title }, index) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-label={`${year}: ${title}`}
                  aria-current={index === current ? 'step' : undefined}
                  className="group block pt-2 text-xs font-medium"
                >
                  <span
                    className={cn(
                      'block h-1 rounded-full transition-colors duration-300',
                      index <= current
                        ? 'bg-brand'
                        : 'bg-foreground/15 group-hover:bg-foreground/40',
                    )}
                  />
                  <span
                    className={cn(
                      'mt-2 block transition-colors',
                      index === current
                        ? 'text-foreground'
                        : 'text-muted-foreground group-hover:text-foreground',
                    )}
                  >
                    {year}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </div>
  );
}

export function Timeline() {
  const { list, current } = useCurrentMilestone();

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:gap-16">
      <ol ref={list} className="flex flex-col gap-20 lg:gap-0">
        {timeline.map((milestone, index) => {
          const { id, year, when, title, text, image, alt, post } = milestone;

          return (
            <li
              key={id}
              id={id}
              className={cn(
                'scroll-mt-24 transition-opacity duration-500 motion-reduce:transition-none lg:flex lg:min-h-[70svh] lg:scroll-mt-[15svh] lg:flex-col lg:justify-center',
                index !== current && 'lg:opacity-35 lg:focus-within:opacity-100',
              )}
            >
              <p className="font-display text-6xl text-brand-ink lg:text-7xl">{year}</p>
              <p className="mt-3 text-sm font-medium text-muted-foreground">{when}</p>

              <h3 className="mt-5 text-2xl font-semibold">{title}</h3>
              <p className="mt-3 text-pretty text-muted-foreground">{text}</p>

              {post && (
                <Link
                  href={post as any}
                  className="group mt-4 inline-flex items-center gap-1.5 self-start text-[0.9375rem] font-medium underline-offset-4 hover:underline"
                >
                  Read the post
                  <ArrowRight
                    className={cn('size-4 text-brand-ink', nudgeStyles.forward)}
                    aria-hidden="true"
                  />
                </Link>
              )}

              <BrowserFrame
                {...frameOf(milestone)}
                className="mt-6 shadow-[0_0_0_1px_var(--border)] lg:hidden"
              >
                <FadeImage src={image} alt={alt} fill sizes="100vw" className="object-cover" />
              </BrowserFrame>
            </li>
          );
        })}
      </ol>

      <Screen current={current} />
    </div>
  );
}

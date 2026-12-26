'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { nudgeStyles } from '@mue/ui/motion-styles';
import { ArrowRight, House, MousePointerClick } from 'lucide-react';

import { BrowserFrame } from '@/app/(site)/_components/BrowserFrame';

import { cn } from '@/app/lib/utils';

import { type ExhibitId, type Milestone, timeline } from '../timeline';

import { PHOTOS, photoOf } from './exhibits/archive';
import { Exhibit } from './exhibits/Exhibit';

const MIDDLE_OF_SCREEN = '-50% 0px -50% 0px';

type Turns = Partial<Record<ExhibitId, number>>;
type ScreenProps = { milestone: Milestone; turn: number; onNewTab: () => void; className?: string };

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

function frameOf({ tab, icon }: Milestone) {
  if (icon === 'none') return { tab, icon: null };
  if (icon === 'house') return { tab, icon: <House className="size-3.5 fill-current" /> };

  return { tab };
}

function Screen({ milestone, turn, onNewTab, className }: ScreenProps) {
  const { id, hint } = milestone;
  const changes = PHOTOS[id].length > 1 || id === 'blobbit';

  return (
    <div className={className}>
      <BrowserFrame
        {...frameOf(milestone)}
        onNewTab={changes ? onNewTab : undefined}
        className="shadow-[0_0_0_1px_rgb(255_255_255/0.12),0_40px_100px_-30px_rgb(0_0_0/0.9)]"
      >
        <Exhibit key={id} id={id} turn={turn} />
      </BrowserFrame>

      <p className="mt-4 flex min-h-6 items-center gap-2 text-sm text-white/75">
        {hint && (
          <>
            <MousePointerClick className="size-4 shrink-0 text-brand" aria-hidden="true" />
            {hint}
          </>
        )}
      </p>
    </div>
  );
}

function Backdrop({ current, turns }: { current: number; turns: Turns }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      <div className="sticky top-0 h-svh overflow-hidden">
        {timeline.map(({ id }, index) => {
          const photo = photoOf(id, turns[id] ?? 0);
          const near = Math.abs(index - current) < 2;

          return (
            <div
              key={id}
              className={cn(
                'absolute inset-0 transition-opacity duration-1000',
                index === current ? 'opacity-55' : 'opacity-0',
                !photo && 'bg-white/50',
              )}
            >
              {photo && near && (
                <Image
                  src={photo.src}
                  alt=""
                  fill
                  sizes="10vw"
                  loading="eager"
                  className="scale-125 object-cover blur-3xl saturate-150"
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Years({ current }: { current: number }) {
  return (
    <nav aria-label="Jump to a version" className="mt-5">
      <ol className="grid auto-cols-fr grid-flow-col gap-1.5">
        {timeline.map(({ id, year, title }, index) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-label={`${year}: ${title}`}
              aria-current={index === current ? 'step' : undefined}
              className="group block py-2 text-xs font-medium"
            >
              <span
                className={cn(
                  'block h-1 rounded-full transition-colors duration-300',
                  index <= current ? 'bg-brand' : 'bg-white/25 group-hover:bg-white/60',
                )}
              />
              <span
                className={cn(
                  'mt-2 block min-h-4 transition-colors group-hover:text-white',
                  index === current ? 'text-white' : 'text-white/60',
                )}
              >
                {year !== timeline[index - 1]?.year && year}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Timeline() {
  const { list, current } = useCurrentMilestone();
  const [turns, setTurns] = useState<Turns>({});

  const screenOf = (milestone: Milestone) => ({
    milestone,
    turn: turns[milestone.id] ?? 0,
    onNewTab: () => setTurns({ ...turns, [milestone.id]: (turns[milestone.id] ?? 0) + 1 }),
  });

  return (
    <section
      aria-labelledby="timeline"
      className="dark relative isolate mt-24 bg-black text-white sm:mt-32"
    >
      <Backdrop current={current} turns={turns} />

      <header className="mx-auto max-w-3xl px-6 pt-24 text-center sm:pt-32">
        <h2 id="timeline" className="font-display text-[2.75rem] text-balance sm:text-7xl">
          Watch a new tab grow up
        </h2>
        <p className="mt-6 text-lg text-pretty text-white/75">
          These aren’t screenshots. We dug out the old code, photos and quotes, and rebuilt each
          version so it works right here, at your time of day.
        </p>
      </header>

      <div className="mx-auto w-full max-w-[96rem] px-6 pt-20 pb-24 lg:grid lg:grid-cols-[minmax(0,21rem)_minmax(0,1fr)] lg:gap-16 lg:px-12 lg:pt-0 lg:pb-0 xl:gap-20">
        <ol ref={list} className="flex flex-col gap-24 lg:gap-0 lg:py-[7.5svh]">
          {timeline.map((milestone, index) => {
            const { id, year, when, title, text, post } = milestone;

            return (
              <li
                key={id}
                id={id}
                className={cn(
                  'scroll-mt-24 transition-opacity duration-500 lg:flex lg:min-h-[85svh] lg:scroll-mt-[7.5svh] lg:flex-col lg:justify-center',
                  index !== current && 'lg:opacity-30 lg:focus-within:opacity-100',
                )}
              >
                <p className="font-display text-7xl lg:text-8xl">{year}</p>
                <p className="mt-4 text-sm font-medium text-white/70">{when}</p>

                <h3 className="mt-6 text-2xl font-semibold">{title}</h3>
                <p className="mt-3 text-pretty text-white/80">{text}</p>

                {post && (
                  <Link
                    href={post as any}
                    className="group mt-4 inline-flex items-center gap-1.5 self-start text-[0.9375rem] font-medium underline-offset-4 hover:underline"
                  >
                    Read the post
                    <ArrowRight
                      className={cn('size-4 text-brand', nudgeStyles.forward)}
                      aria-hidden="true"
                    />
                  </Link>
                )}

                <Screen {...screenOf(milestone)} className="mt-6 lg:hidden" />
              </li>
            );
          })}
        </ol>

        <div className="hidden lg:block">
          <div className="sticky top-0 flex h-svh flex-col justify-center pt-16">
            <div className="mx-auto w-full max-w-[calc((100svh-15rem)*1.9)]">
              <Screen {...screenOf(timeline[current])} />
              <Years current={current} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

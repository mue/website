'use client';

import { useEffect, useRef, useState } from 'react';
import Link from '@/app/components/Link';

import { nudgeStyles } from '@mue/ui/motion-styles';
import { ArrowRight, House } from 'lucide-react';

import { BrowserFrame } from '@/app/[locale]/(site)/_components/BrowserFrame';

import { cn } from '@/app/lib/utils';

import { type ExhibitId, type Milestone, timeline } from '../timeline';

import { PHOTOS, photoOf } from './exhibits/archive';
import { Exhibit } from './exhibits/Exhibit';
import { GLOWS } from './exhibits/glows';
import { useI18n } from '@/app/lib/i18n/client';

const WHERE_TEXT_IS_READ = { phone: '-65% 0px -35% 0px', wide: '-50% 0px -50% 0px' };
const HEADER = 64;
const FAR_BELOW = 100_000;

type Turns = Partial<Record<ExhibitId, number>>;
type ScreenProps = { milestone: Milestone; turn: number; onNewTab: () => void };

function useCurrentMilestone() {
  const list = useRef<HTMLOListElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const items = [...(list.current?.children ?? [])];
    const wide = window.matchMedia('(min-width: 64rem)').matches;

    const observer = new IntersectionObserver(
      (entries) => {
        const reached = entries.find((entry) => entry.isIntersecting);
        if (reached) setCurrent(items.indexOf(reached.target));
      },
      { rootMargin: WHERE_TEXT_IS_READ[wide ? 'wide' : 'phone'] },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return { list, current };
}

function usePinned() {
  const start = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([{ isIntersecting }]) => setPinned(!isIntersecting),
      { rootMargin: `-${HEADER}px 0px ${FAR_BELOW}px 0px` },
    );

    observer.observe(start.current!);
    return () => observer.disconnect();
  }, []);

  return { start, pinned };
}

function frameOf({ tab, icon }: Milestone) {
  if (icon === 'none') return { tab, icon: null };
  if (icon === 'house') return { tab, icon: <House className="size-3.5 fill-current" /> };

  return { tab };
}

function Screen({ milestone, turn, onNewTab }: ScreenProps) {
  const { id } = milestone;
  const changes = PHOTOS[id].length > 1 || id === 'blobbit';

  return (
    <div>
      <BrowserFrame
        {...frameOf(milestone)}
        onNewTab={changes ? onNewTab : undefined}
        className="shadow-[0_0_0_1px_rgb(255_255_255/0.12),0_40px_100px_-30px_rgb(0_0_0/0.9)]"
      >
        <Exhibit key={id} id={id} turn={turn} />
      </BrowserFrame>

      <p className="mt-3 min-h-5 lg:mt-4 lg:min-h-6" />
    </div>
  );
}

type GlowProps = { current: number; turns: Turns };

function Glow({ current, turns }: GlowProps) {
  return timeline.map(({ id }, index) => {
    const photo = photoOf(id, turns[id] ?? 0);

    return (
      <div
        key={id}
        className={cn(
          'absolute inset-0 bg-cover bg-center transition-opacity duration-700',
          index === current ? 'opacity-55' : 'opacity-0',
          !photo && 'bg-white/50',
        )}
        style={photo ? { backgroundImage: `url(${GLOWS[photo.src]})` } : undefined}
      />
    );
  });
}

function Backdrop(props: GlowProps) {
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      <div className="sticky top-0 h-lvh overflow-hidden">
        <Glow {...props} />
      </div>
    </div>
  );
}

function PhoneCurtain({ shown, ...props }: GlowProps & { shown: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        !shown && 'invisible',
        'absolute inset-x-0 top-0 -bottom-5 -z-10 overflow-hidden mask-[linear-gradient(black_calc(100%-1.25rem),transparent)] lg:hidden',
      )}
    >
      <div className="absolute inset-x-0 -top-16 h-lvh bg-black">
        <Glow {...props} />
      </div>
    </div>
  );
}

function Years({ current }: { current: number }) {
  const { t } = useI18n();

  return (
    <nav aria-label={t('about.timeline.jump')} className="mt-1 lg:mt-5">
      <ol className="grid auto-cols-fr grid-flow-col gap-1.5">
        {timeline.map(({ id, year }, index) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-label={t('about.timeline.year', {
                year,
                title: t(`about.timeline.milestones.${id}.title`),
              })}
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
                  'mt-2 hidden min-h-4 transition-colors group-hover:text-white lg:block',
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
  const { t } = useI18n();
  const { list, current } = useCurrentMilestone();
  const { start, pinned } = usePinned();
  const [turns, setTurns] = useState<Turns>({});

  const shown = timeline[current];

  const openNewTab = () => setTurns({ ...turns, [shown.id]: (turns[shown.id] ?? 0) + 1 });

  return (
    <section
      aria-labelledby="timeline"
      className="dark relative isolate mt-24 bg-black text-white sm:mt-32"
    >
      <Backdrop current={current} turns={turns} />

      <header className="mx-auto max-w-3xl px-6 pt-24 text-center sm:pt-32">
        <h2 id="timeline" className="font-display text-[2.75rem] text-balance sm:text-7xl">
          {t('about.timeline.title')}
        </h2>
        <p className="mt-6 text-lg text-pretty text-white/75">{t('about.timeline.description')}</p>
      </header>

      <div className="mx-auto w-full max-w-[96rem] px-6 pt-8 lg:-mt-16 lg:grid lg:grid-cols-[minmax(0,21rem)_minmax(0,1fr)] lg:gap-16 lg:px-12 lg:pt-0 xl:gap-20">
        <div ref={start} className="h-px lg:hidden" />

        <div className="sticky top-16 z-10 -mx-6 px-6 pt-3 lg:top-0 lg:order-last lg:mx-0 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:self-start lg:px-0 lg:pt-16">
          <PhoneCurtain shown={pinned} current={current} turns={turns} />

          <div className="mx-auto w-full max-w-md lg:max-w-[calc((100svh-15rem)*1.9)]">
            <Screen milestone={shown} turn={turns[shown.id] ?? 0} onNewTab={openNewTab} />
            <Years current={current} />
          </div>
        </div>

        <ol ref={list} data-snaps className="mx-auto max-w-md lg:max-w-none lg:pb-[7.5svh]">
          {timeline.map(({ id, year, post }, index) => (
            <li
              key={id}
              id={id}
              className={cn(
                'relative min-h-[max(17rem,calc(100svh-21.5rem))] scroll-mt-[21.5rem] pt-5 pb-4 transition-opacity duration-500 lg:flex lg:scroll-mt-[7.5svh] lg:flex-col lg:justify-center lg:py-0',
                index === 0 ? 'lg:min-h-[65svh]' : 'lg:min-h-[85svh]',
                index !== current && 'opacity-30 focus-within:opacity-100',
              )}
            >
              <span className="absolute top-0 h-px w-px snap-start scroll-mt-[21.5rem]" />

              <div>
                <p className="font-caption text-base font-medium text-white/70 lg:text-lg">
                  {t(`about.timeline.milestones.${id}.when`)}
                </p>
                <p className="font-display tabular mt-1 text-6xl lg:mt-2 lg:text-8xl">{year}</p>
              </div>

              <div className="mt-4 border-t border-white/15 pt-4 lg:mt-6 lg:pt-6">
                <h3 className="text-xl font-semibold lg:text-2xl">
                  {t(`about.timeline.milestones.${id}.title`)}
                </h3>
                <p className="mt-2 text-[0.9375rem] text-pretty text-white/80 lg:mt-3 lg:text-base">
                  {t(`about.timeline.milestones.${id}.text`)}
                </p>
              </div>

              {post && (
                <Link
                  href={post}
                  className="group mt-3 inline-flex items-center gap-1.5 self-start text-[0.9375rem] font-medium underline-offset-4 hover:underline lg:mt-4"
                >
                  {t('about.timeline.read')}
                  <ArrowRight
                    className={cn('size-4 text-brand', nudgeStyles.forward)}
                    aria-hidden="true"
                  />
                </Link>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

'use client';

import { nudgeStyles } from '@mue/ui/motion-styles';
import { cn } from '@/app/lib/utils';
import Link from '@/app/components/Link';

import { ArrowRight, ArrowUpRight, History, Monitor, SquareTerminal } from 'lucide-react';

import { CLI_URL, LEGACY_URL } from '@/app/lib/constants/apps';
import { useI18n } from '@/app/lib/i18n/client';

const places = [
  { id: 'desktop', name: 'Mue Desktop', Icon: Monitor, href: '/desktop' },
  { id: 'cli', name: 'Mue CLI', Icon: SquareTerminal, href: CLI_URL },
  { id: 'legacy', name: 'Mue Legacy', Icon: History, href: LEGACY_URL },
] as const;

export function OtherPlaces() {
  const { t } = useI18n();

  return (
    <section className="border-t border-border py-20 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
        <h2 className="font-display text-3xl sm:text-4xl">{t('download.places.title')}</h2>
        <p className="mt-3 text-muted-foreground">{t('download.places.description')}</p>

        <ul className="mt-10 grid gap-px overflow-hidden rounded-xl bg-border shadow-[0_0_0_1px_var(--border)] md:grid-cols-3">
          {places.map(({ id, name, Icon, href }) => {
            const external = href.startsWith('http');
            const Arrow = external ? ArrowUpRight : ArrowRight;
            const className =
              'group flex h-full flex-col p-6 transition-colors hover:bg-secondary focus-visible:-outline-offset-2';
            const inner = (
              <>
                <Icon className="h-6 w-6" aria-hidden="true" />
                <h3 className="mt-5 text-lg font-bold">{name}</h3>
                <p className="mt-1.5 mb-6 text-muted-foreground">
                  {t(`download.places.${id}.body`)}
                </p>
                <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium underline-offset-4 group-hover:underline">
                  {t(`download.places.${id}.action`)}
                  <Arrow
                    className={cn('h-4 w-4', nudgeStyles[external ? 'out' : 'forward'])}
                    aria-hidden="true"
                  />
                </span>
              </>
            );

            return (
              <li key={name} className="bg-card">
                {external ? (
                  <a href={href} target="_blank" rel="noreferrer" className={className}>
                    {inner}
                  </a>
                ) : (
                  <Link href={href} className={className}>
                    {inner}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

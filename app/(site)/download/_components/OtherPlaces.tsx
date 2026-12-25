import { nudgeStyles } from '@mue/ui/motion-styles';
import { cn } from '@/app/lib/utils';
import type { ReactNode } from 'react';
import Link from 'next/link';

import { ArrowRight, ArrowUpRight, History, Monitor, SquareTerminal } from 'lucide-react';

import { CLI_URL, LEGACY_URL } from '@/app/lib/constants/apps';

const places: {
  name: string;
  Icon: typeof Monitor;
  body: ReactNode;
  action: string;
  href: string;
}[] = [
  {
    name: 'Mue Desktop',
    Icon: Monitor,
    body: 'A small tray app that sets your wallpaper to a new Mue photo every so often. For Windows, macOS and Linux.',
    action: 'See Mue Desktop',
    href: '/desktop',
  },
  {
    name: 'Mue CLI',
    Icon: SquareTerminal,
    body: 'A new tab in your terminal, with photos, quotes, weather and marketplace packs.',
    action: 'View on GitHub',
    href: CLI_URL,
  },
  {
    name: 'Mue Legacy',
    Icon: History,
    body: (
      <>
        A web page for retro PCs, from Internet Explorer 11 back to the Windows 98 era. Set{' '}
        <span className="font-medium text-foreground">http://legacy.muetab.com</span> as your
        homepage.
      </>
    ),
    action: 'Open Mue Legacy',
    href: LEGACY_URL,
  },
];

export function OtherPlaces() {
  return (
    <section className="border-t border-border py-20 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
        <h2 className="font-display text-3xl sm:text-4xl">Mue in other places</h2>
        <p className="mt-3 text-muted-foreground">
          On your desktop, in your terminal and on your retro PC.
        </p>

        <ul className="mt-10 grid gap-px overflow-hidden rounded-xl bg-border shadow-[0_0_0_1px_var(--border)] md:grid-cols-3">
          {places.map(({ name, Icon, body, action, href }) => {
            const external = href.startsWith('http');
            const Arrow = external ? ArrowUpRight : ArrowRight;
            const className =
              'group flex h-full flex-col p-6 transition-colors hover:bg-secondary focus-visible:-outline-offset-2';
            const inner = (
              <>
                <Icon className="h-6 w-6" aria-hidden="true" />
                <h3 className="mt-5 text-lg font-bold">{name}</h3>
                <p className="mt-1.5 mb-6 text-muted-foreground">{body}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium underline-offset-4 group-hover:underline">
                  {action}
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
                  <Link href={href as any} className={className}>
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

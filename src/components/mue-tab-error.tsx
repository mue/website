import type { ReactNode } from 'react';
import { Link } from '@tanstack/react-router';

import { MuePhotoInfo } from '@/components/home/mue-widgets';

const links = [
  { label: "What's new", href: '/blog' },
  { label: 'Documentation', href: '/docs' },
  { label: 'Marketplace', href: '/marketplace' },
  { label: 'Contact', href: '/contact' },
] as const;

type MueTabErrorProps = {
  /** The status code, shown as the tab's clock: "404" reads 4:04. */
  clock: string;
  greeting: string;
  quote: string;
  quoteAuthor: string;
  photo: { src: string; location: string; photographer: string };
  actions: ReactNode;
  children?: ReactNode;
};

/**
 * Error pages set as a Mue new tab: a full-bleed photo with the greeting, clock
 * and quote stacked in the centre, at the extension's own sizes
 * (mue/src/scss/index.scss #center, features/greeting, features/time).
 */
export function MueTabError({
  clock,
  greeting,
  quote,
  quoteAuthor,
  photo,
  actions,
  children,
}: MueTabErrorProps) {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden bg-ink text-white">
      <img
        src={photo.src}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="animate-cover-settle absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/30" />

      <div className="flex flex-1 flex-col items-center justify-center px-6 pt-20 pb-32 text-center text-[calc(10px+2vmin)] [text-shadow:0_0_25px_rgb(0_0_0/30%)]">
        <h1 className="animate-fade-up text-[1.6em] font-bold">{greeting}</h1>
        <p className="animate-fade-up animate-delay-100 tabular text-[4em] leading-[1.15] font-bold [filter:drop-shadow(0.4rem_0.4rem_0_#111c)]">
          <span className="sr-only">Error {clock}</span>
          <span aria-hidden="true">
            {clock.slice(0, -2)}:{clock.slice(-2)}
          </span>
        </p>

        <figure className="animate-fade-up animate-delay-200 mt-4 max-w-xl">
          <blockquote className="text-[0.8em] leading-relaxed">“{quote}”</blockquote>
          <figcaption className="mt-1 text-[0.6em] text-white/75">{quoteAuthor}</figcaption>
        </figure>

        {children}

        <div className="animate-fade-up animate-delay-300 mt-10 flex flex-wrap items-center justify-center gap-3 text-base [text-shadow:none]">
          {actions}
        </div>

        <nav
          aria-label="Popular pages"
          className="animate-fade-up animate-delay-400 mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/80"
        >
          {links.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="absolute bottom-6 left-6 max-w-[calc(100%-3rem)] lg:left-12">
        <MuePhotoInfo location={photo.location} photographer={photo.photographer} />
      </div>
    </section>
  );
}

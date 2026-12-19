import type { ReactNode } from 'react';
import Link from 'next/link';

import { DiscordIcon } from '@/app/components/BrandIcons';
import { Button } from '@/app/components/ui/Button';

import { cn } from '@/app/lib/utils';

const LEGAL_PAGES = [
  { href: '/privacy', label: 'Privacy policy' },
  { href: '/dmca', label: 'DMCA policy' },
  { href: '/license', label: 'License' },
] as const;

type LegalHref = (typeof LEGAL_PAGES)[number]['href'];

type LegalPageProps = {
  current: LegalHref;
  title: string;
  intro: ReactNode;
  /** e.g. "Last updated: 8 September 2024" */
  meta?: string;
  children: ReactNode;
};

/** Shared frame for the legal pages: a small menu between them, a header, then sections. */
export function LegalPage({ current, title, intro, meta, children }: LegalPageProps) {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 pt-16 pb-24 sm:pt-24 sm:pb-32 lg:px-12">
      <div className="lg:grid lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-16">
        <nav aria-label="Legal pages" className="mb-10 lg:sticky lg:top-28 lg:mb-0 lg:self-start">
          <p className="plate-caption mb-3 hidden lg:block">Legal</p>
          <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
            {LEGAL_PAGES.map((page) => (
              <li key={page.href}>
                <Link
                  href={page.href}
                  aria-current={page.href === current ? 'page' : undefined}
                  className={cn(
                    'block rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                    page.href === current
                      ? 'bg-muted text-foreground'
                      : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground',
                  )}
                >
                  {page.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <article className="max-w-3xl">
          <header>
            <h1 className="font-display text-[2.5rem] text-balance sm:text-[3.5rem]">{title}</h1>
            <p className="mt-5 text-base text-pretty text-muted-foreground sm:text-lg">{intro}</p>
            {meta && <p className="plate-caption mt-4">{meta}</p>}
          </header>
          <div className="mt-14 space-y-14">{children}</div>
        </article>
      </div>
    </div>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-xl font-semibold sm:text-2xl">{title}</h2>
      <div className="mt-4 space-y-4 text-muted-foreground">{children}</div>
    </section>
  );
}

/** A soft tinted card, matching the docs index. */
export function LegalCard({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('rounded-xl bg-muted/60 p-5 sm:p-6', className)}>{children}</div>;
}

export function LegalList({ items, ordered = false }: { items: ReactNode[]; ordered?: boolean }) {
  const Tag = ordered ? 'ol' : 'ul';
  return (
    <Tag
      className={cn(
        'space-y-2 pl-5 marker:text-brand-ink',
        ordered ? 'list-decimal marker:font-semibold' : 'list-disc',
      )}
    >
      {items.map((item, i) => (
        <li key={i} className="pl-1">
          {item}
        </li>
      ))}
    </Tag>
  );
}

/** Closing panel shared by the legal pages: the update notice and where to ask questions. */
export function LegalContact({ children }: { children: ReactNode }) {
  return (
    <LegalCard className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
      <div>
        <h2 className="text-lg font-semibold">Have a question?</h2>
        <p className="mt-1 text-[0.9375rem] text-muted-foreground">{children}</p>
      </div>
      <div className="flex shrink-0 flex-wrap gap-2">
        <Button asChild>
          <Link href="/contact">Get in touch</Link>
        </Button>
        <Button asChild variant="ghost" className="bg-background hover:bg-background/70">
          <a href="https://discord.gg/zv8C9F8" target="_blank" rel="noreferrer">
            <DiscordIcon className="size-4" />
            Discord
          </a>
        </Button>
      </div>
    </LegalCard>
  );
}

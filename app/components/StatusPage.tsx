import type { ReactNode } from 'react';
import { T } from '@/app/lib/i18n/client';

type StatusPageProps = {
  code: string;
  title: ReactNode;
  description: ReactNode;
  actions: ReactNode;
  children?: ReactNode;
};

export function StatusPage({ code, title, description, actions, children }: StatusPageProps) {
  return (
    <section className="mx-auto flex min-h-[calc(100svh-12rem)] max-w-xl flex-col items-center justify-center px-6 py-24 text-center">
      <p className="tabular font-display text-[7rem] leading-none text-brand sm:text-[10rem]">
        <span className="sr-only">
          <T id="errors.code" />{' '}
        </span>
        {code}
      </p>

      <h1 className="mt-6 font-display text-[2rem] text-balance sm:text-4xl">{title}</h1>
      <p className="mt-4 text-lg text-muted-foreground">{description}</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">{actions}</div>

      {children}
    </section>
  );
}

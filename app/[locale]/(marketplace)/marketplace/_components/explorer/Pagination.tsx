'use client';

import { useWords } from '@/app/lib/words/use-words';
import { glideStyles, useCarryingGlide } from '@mue/ui/motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { cn } from '@/app/lib/utils';

type PaginationProps = {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
};

export function Pagination({ page, totalPages, onChange }: PaginationProps) {
  const glide = useCarryingGlide({ item: 'button[data-page]', colour: 'var(--background)' });

  const { say } = useWords();

  if (totalPages <= 1) return null;

  const pages: Array<number | 'gap'> = [];
  for (let p = 1; p <= totalPages; p++) {
    if (p === 1 || p === totalPages || Math.abs(p - page) <= 1) pages.push(p);
    else if (pages[pages.length - 1] !== 'gap') pages.push('gap');
  }

  const step =
    'grid h-(--size-control) min-w-(--size-control) place-items-center rounded-(--radius-control) px-3 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40';

  return (
    <nav
      aria-label={say('discover.pages.title')}
      className="relative isolate flex items-center justify-center gap-1"
    >
      <button
        type="button"
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        className={cn(step, 'text-foreground hover:bg-muted')}
        aria-label={say('discover.pages.previous')}
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      {pages.map((p, i) =>
        p === 'gap' ? (
          <span key={`gap-${i}`} aria-hidden className="px-1 text-muted-foreground">
            …
          </span>
        ) : (
          <button
            key={p}
            type="button"
            data-page
            onClick={() => onChange(p)}
            aria-current={p === page ? 'page' : undefined}
            className={cn(
              step,
              'relative tabular',
              p === page
                ? 'text-background'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground',
            )}
          >
            {p === page && (
              <span
                ref={glide}
                aria-hidden
                data-glide
                className={cn(glideStyles, 'inset-0 -z-1 rounded-(--radius-control) bg-foreground')}
              />
            )}
            {p}
          </button>
        ),
      )}

      <button
        type="button"
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        className={cn(step, 'text-foreground hover:bg-muted')}
        aria-label={say('discover.pages.next')}
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  );
}

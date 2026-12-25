'use client';

import { Search, X } from 'lucide-react';

import { cn } from '@/app/lib/utils';

type SearchFieldProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label: string;
  /** Beside other controls: the same height as them, instead of the large one it has on its own. */
  inline?: boolean;
  className?: string;
};

/** The marketplace's search box. In Mue it is the size of the one in its Library. */
export function SearchField({
  value,
  onChange,
  placeholder,
  label,
  inline = false,
  className,
}: SearchFieldProps) {
  return (
    <div className={cn('relative', className)}>
      <Search
        className={cn(
          'pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-muted-foreground embed:left-3',
          inline && 'left-3',
        )}
        aria-hidden
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === 'Escape' && onChange('')}
        placeholder={placeholder}
        aria-label={label}
        className={cn(
          'h-(--size-control-lg) w-full rounded-(--radius-control) bg-muted pr-12 pl-11 text-base text-foreground outline-none ring-1 ring-transparent transition-[box-shadow,background-color] placeholder:text-muted-foreground hover:ring-border focus:bg-background focus:ring-2 focus:ring-ring embed:h-(--size-control) embed:pr-9 embed:pl-9 embed:text-sm [&::-webkit-search-cancel-button]:hidden',
          inline && 'h-(--size-control) pr-9 pl-9 sm:text-sm',
        )}
      />

      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          className={cn(
            'absolute top-1/2 right-3 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-background hover:text-foreground embed:right-1 embed:h-7 embed:w-7',
            inline && 'right-1 h-7 w-7',
          )}
          aria-label="Clear search"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

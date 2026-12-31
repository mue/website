'use client';

import type { ReactNode } from 'react';

import { Plus } from 'lucide-react';

import Logo from '@/app/components/Logo';

import { cn } from '@/app/lib/utils';
import { useI18n } from '@/app/lib/i18n/client';

type BrowserFrameProps = {
  children: ReactNode;
  tab?: string;
  icon?: ReactNode;
  onNewTab?: () => void;
  className?: string;
};

export function BrowserFrame({
  children,
  tab,
  icon = <Logo className="h-3.5 w-3.5 shrink-0" />,
  onNewTab,
  className,
}: BrowserFrameProps) {
  const { t } = useI18n();

  return (
    <div className={cn('overflow-hidden rounded-xl bg-[#1b1b1b]', className)}>
      <div className="flex h-10 items-end gap-3 px-3">
        <span aria-hidden="true" className="flex gap-1.5 self-center pr-2">
          {[0, 1, 2].map((dot) => (
            <span key={dot} className="h-2.5 w-2.5 rounded-full bg-white/15" />
          ))}
        </span>

        <span
          aria-hidden="true"
          className="flex h-8 w-40 items-center gap-2 rounded-t-lg bg-[#2a2a2a] px-3 text-xs text-white/80 sm:w-48"
        >
          {icon}
          {tab ?? t('widgets.new_tab')}
        </span>

        {onNewTab && (
          <button
            type="button"
            onClick={onNewTab}
            aria-label={t('widgets.open_tab')}
            className="mb-0.5 -ml-1.5 grid size-7 place-items-center rounded-full bg-brand text-ink transition-[scale,background-color] hover:bg-white active:scale-90"
          >
            <Plus className="size-4" strokeWidth={2.75} aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="relative aspect-[19/10] bg-black">{children}</div>
    </div>
  );
}

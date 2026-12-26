import type { ReactNode } from 'react';

import Logo from '@/app/components/Logo';

import { cn } from '@/app/lib/utils';

type BrowserFrameProps = {
  children: ReactNode;
  tab?: string;
  icon?: ReactNode;
  className?: string;
};

export function BrowserFrame({
  children,
  tab = 'New Tab',
  icon = <Logo className="h-3.5 w-3.5 shrink-0" />,
  className,
}: BrowserFrameProps) {
  return (
    <div className={cn('overflow-hidden rounded-xl bg-[#1b1b1b]', className)}>
      <div aria-hidden="true" className="flex h-10 items-end gap-3 px-3">
        <span className="flex gap-1.5 self-center pr-2">
          {[0, 1, 2].map((dot) => (
            <span key={dot} className="h-2.5 w-2.5 rounded-full bg-white/15" />
          ))}
        </span>

        <span className="flex h-8 w-48 items-center gap-2 rounded-t-lg bg-[#2a2a2a] px-3 text-xs text-white/80">
          {icon}
          {tab}
        </span>
      </div>

      <div className="relative aspect-[19/10] bg-black">{children}</div>
    </div>
  );
}

'use client';

import { Copy, Share, UserRound, Star } from 'lucide-react';

import { cn } from '@/app/lib/utils';
import { useI18n } from '@/app/lib/i18n/client';

const glass =
  'rounded-xl bg-white/70 text-black shadow-[0_0_0_1px_#e7e3e9] backdrop-blur-[15px] [text-shadow:none] dark:bg-black/70 dark:text-white dark:shadow-[0_0_0_1px_#484848]';
const subText = 'text-[#333] dark:text-[#a0a0a0]';
const ring = 'shadow-[0_0_0_1px_#e7e3e9] dark:shadow-[0_0_0_1px_#484848]';

export function MueAuthorCard({
  author,
  occupation,
  className,
}: {
  author: string;
  occupation?: string;
  className?: string;
}) {
  return (
    <div className={cn(glass, 'flex h-[70px] items-center text-left font-light', className)}>
      <span
        className={cn(
          'grid h-full w-[70px] shrink-0 place-items-center rounded-l-xl bg-black/5 dark:bg-black/40',
          ring,
        )}
      >
        <UserRound className="h-7 w-7 text-black/70 dark:text-white/80" aria-hidden="true" />
      </span>

      <span className="flex min-w-0 flex-col justify-center px-5">
        <span className="truncate text-[18px] leading-tight">{author}</span>
        {occupation && (
          <span className={cn('truncate text-sm leading-tight', subText)}>{occupation}</span>
        )}
      </span>

      <span aria-hidden="true" className="hidden items-center gap-2.5 pr-5 sm:flex">
        {[Copy, Share, Star].map((Icon, i) => (
          <span key={i} className={cn('rounded-xl bg-white p-[11px] dark:bg-[#222]', ring)}>
            <Icon className="h-[1.1rem] w-[1.1rem]" />
          </span>
        ))}
      </span>
    </div>
  );
}

function CompactMap({ path }: { path: string }) {
  return (
    <span
      aria-hidden="true"
      className="relative h-[53px] w-[53px] shrink-0 overflow-hidden rounded-[7px] shadow-[0_0_0_1px_rgb(0_0_0/12%)] dark:shadow-[0_0_0_1px_rgb(255_255_255/28%)]"
    >
      <svg viewBox="0 0 100 100" className="h-full w-full bg-[#c4dcf0] dark:bg-[#111]">
        <path
          d={path}
          className="fill-[#f8f4f0] stroke-[#cfc7bf] dark:fill-[#2c2c2c] dark:stroke-[#444]"
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
      </svg>
      <span className="absolute top-1/2 left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-white/95 bg-[#555] opacity-[0.82] shadow-[0_0_0_1px_rgb(0_0_0/20%)] dark:bg-[#2d3e5f] dark:opacity-100" />
    </span>
  );
}

export function MuePhotoInfo({
  location,
  photographer,
  mapPath,
  className,
}: {
  location: string;
  photographer: string;
  mapPath?: string;
  className?: string;
}) {
  const { t } = useI18n();

  return (
    <div className={cn(glass, 'flex min-w-0 items-center gap-3.5 px-[18px] py-[14px]', className)}>
      {mapPath && <CompactMap path={mapPath} />}
      <span className="flex min-w-0 flex-1 flex-col gap-[3px]">
        <span className="truncate text-[18px] leading-tight font-medium">{location}</span>
        {photographer && (
          <span className={cn('truncate text-sm leading-tight font-light', subText)}>
            {t('widgets.photo_by', { photographer })}
          </span>
        )}
      </span>
    </div>
  );
}

export function MueSwitch({ checked }: { checked: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'relative h-8 w-[52px] shrink-0 rounded-2xl',
        checked ? 'bg-[#ff5c25]' : 'bg-[#d4d4d4] dark:bg-[#262626]',
      )}
    >
      <span
        className={cn(
          'absolute top-1 left-1 h-6 w-6 rounded-full bg-white shadow-[0_2px_4px_rgb(0_0_0/20%)]',
          checked && 'translate-x-5',
        )}
      />
    </span>
  );
}

'use client';

import { useState } from 'react';
import { FadeImage } from '@/app/components/ui/FadeImage';

import { cn } from '@/app/lib/utils';
import { getInitials } from '@/app/lib/marketplace';

type PackSwatchProps = {
  name: string;
  iconUrl?: string;
  colour?: string;
  className?: string;
};

/** A pack's own mark: its colour owns the square, its icon sits on it. */
export function PackSwatch({ name, iconUrl, colour, className }: PackSwatchProps) {
  const [failed, setFailed] = useState(false);
  const showIcon = Boolean(iconUrl) && !failed;

  return (
    <span
      aria-hidden
      className={cn(
        'relative grid shrink-0 place-items-center overflow-hidden rounded-[9px] ring-1 ring-black/5 ring-inset dark:ring-white/10',
        !colour && 'bg-muted',
        className,
      )}
      style={colour ? { backgroundColor: colour } : undefined}
    >
      {showIcon && iconUrl ? (
        <FadeImage
          src={iconUrl}
          alt=""
          loading="lazy"
          className="h-[62%] w-[62%] rounded-[6px] object-cover shadow-[0_2px_6px_-2px_rgba(0,0,0,0.35)]"
          onError={() => setFailed(true)}
          // an image that failed before hydration never fires onError, so check on mount
          ref={(img) => {
            if (img?.complete && img.naturalWidth === 0) setFailed(true);
          }}
          width={0}
          height={0}
          unoptimized
        />
      ) : (
        <span className="text-[0.8em] font-bold text-foreground">{getInitials(name)}</span>
      )}
    </span>
  );
}

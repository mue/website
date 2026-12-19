'use client';

import { useState } from 'react';

import { cn } from '@/lib/utils';

type CollectionImageProps = {
  src?: string;
  name: string;
  className?: string;
  eager?: boolean;
};

/** A collection's cover photo; a missing or dead image falls back to the name's initials. */
export function CollectionImage({ src, name, className, eager }: CollectionImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <span
        aria-hidden
        className="absolute inset-0 grid place-items-center pb-[30%] bg-muted font-display text-5xl text-muted-foreground/40"
      >
        {name.slice(0, 2).toUpperCase()}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt=""
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      // an image that failed before hydration never fires onError, so check on mount
      ref={(img) => {
        if (img?.complete && img.naturalWidth === 0) setFailed(true);
      }}
      className={cn('absolute inset-0 h-full w-full object-cover', className)}
    />
  );
}

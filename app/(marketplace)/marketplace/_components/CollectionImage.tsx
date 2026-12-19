'use client';

import { useState } from 'react';
import { FadeImage } from '@/app/components/ui/FadeImage';

import { cn } from '@/app/lib/utils';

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
    // collection art comes from any host the API lists, so it is served as-is
    <FadeImage
      src={src}
      alt=""
      fill
      unoptimized
      loading={eager ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      // an image that failed before hydration never fires onError, so check on mount
      ref={(img) => {
        if (img?.complete && img.naturalWidth === 0) setFailed(true);
      }}
      className={cn('object-cover', className)}
    />
  );
}

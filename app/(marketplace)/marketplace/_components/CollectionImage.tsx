'use client';

import { useState } from 'react';
import { FadeImage } from '@/app/components/ui/FadeImage';

import { COLLECTION_WIDTH, sizedPhoto } from '@/app/lib/image-size';
import { cn } from '@/app/lib/utils';

type CollectionImageProps = {
  src?: string;
  name: string;
  className?: string;
  eager?: boolean;
};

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
    <FadeImage
      src={sizedPhoto(src, COLLECTION_WIDTH)}
      alt=""
      fill
      unoptimized
      loading={eager ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      ref={(img) => {
        if (img?.complete && img.naturalWidth === 0) setFailed(true);
      }}
      className={cn('object-cover', className)}
    />
  );
}

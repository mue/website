'use client';

import { useState, type ComponentProps, type Ref } from 'react';
import Image from 'next/image';

import { cn } from '@/app/lib/utils';

type FadeImageProps = ComponentProps<typeof Image> & { ref?: Ref<HTMLImageElement> };

export function FadeImage({ ref, className, onLoad, src, ...props }: FadeImageProps) {
  const [loadedSrc, setLoadedSrc] = useState<typeof src | null>(null);
  const loaded = loadedSrc === src;
  const eager = props.loading === 'eager' || props.preload;

  return (
    <Image
      {...props}
      src={src}
      data-js-fade
      className={cn(className, !eager && (loaded ? 'animate-image-in' : 'opacity-0'))}
      onLoad={(e) => {
        setLoadedSrc(src);
        onLoad?.(e);
      }}
      ref={(img) => {
        if (img?.complete && img.naturalWidth > 0) setLoadedSrc(src);
        if (typeof ref === 'function') return ref(img);
        if (ref) ref.current = img;
      }}
    />
  );
}

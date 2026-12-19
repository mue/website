'use client';

import { useState, type ComponentProps, type Ref } from 'react';
import Image from 'next/image';

import { cn } from '@/app/lib/utils';

type FadeImageProps = ComponentProps<typeof Image> & { ref?: Ref<HTMLImageElement> };

/**
 * next/image that fades in once decoded instead of popping in over its backdrop.
 * Tracks the src it loaded, so swapping src (lightbox paging) fades the new photo in too.
 */
export function FadeImage({ ref, className, onLoad, src, ...props }: FadeImageProps) {
  const [loadedSrc, setLoadedSrc] = useState<typeof src | null>(null);
  const loaded = loadedSrc === src;

  return (
    <Image
      {...props}
      src={src}
      // shown by the <noscript> style in app/layout.tsx, as onLoad never runs without JS
      data-js-fade
      className={cn(className, loaded ? 'animate-image-in' : 'opacity-0')}
      onLoad={(e) => {
        setLoadedSrc(src);
        onLoad?.(e);
      }}
      ref={(img) => {
        // a server-rendered image can finish loading before hydration, so onLoad never fires
        if (img?.complete && img.naturalWidth > 0) setLoadedSrc(src);
        if (typeof ref === 'function') return ref(img);
        if (ref) ref.current = img;
      }}
    />
  );
}

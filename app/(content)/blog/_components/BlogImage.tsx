'use client';

import { useState, useMemo, useRef, useEffect } from 'react';
import Image from 'next/image';

import { cn } from '@/app/lib/utils';
import { BLOG_IMAGE_GRADIENTS, blogImageGradientIndex } from '@/app/lib/gradients';

type BlogImageProps = {
  src: string;
  alt: string;
  fill?: boolean;
  priority?: boolean;
  className?: string;
  sizes?: string;
  shape?: 'square' | 'rounded' | 'circle';
  aspectRatio?: string;
  blurDataURL?: string;
  placeholder?: 'empty' | 'blur';
};

export function BlogImage({
  src,
  alt,
  fill,
  priority,
  className,
  sizes,
  shape = 'rounded',
  aspectRatio,
  blurDataURL,
  placeholder,
}: BlogImageProps) {
  const [error, setError] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // A server-rendered image can finish loading before hydration, so onLoad never fires.
  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete) {
      if (img.naturalWidth > 0) setLoaded(true);
      else setError(true);
    }
  }, [src]);

  const identifier = alt || src;
  const gradClass = useMemo(
    () => BLOG_IMAGE_GRADIENTS[blogImageGradientIndex(identifier)],
    [identifier],
  );

  const radiusClass =
    shape === 'circle' ? 'rounded-full' : shape === 'square' ? 'rounded-none' : 'rounded-md';

  const ratioClass = useMemo(() => {
    if (!aspectRatio) return null;
    const allowed = new Set(['16/9', '4/3', '1/1', '3/2', '2/3', '21/9']);
    if (!allowed.has(aspectRatio)) return null;
    return `aspect-[${aspectRatio}]`;
  }, [aspectRatio]);

  const baseWrapper = cn(
    'relative overflow-hidden',
    radiusClass,
    ratioClass && !fill && 'w-full',
    fill ? 'absolute inset-0' : 'block',
  );

  // kept under the image while it fades in: dropping it on load would flash the backdrop mid-fade
  const showBlur = placeholder === 'blur' && blurDataURL && !error;

  return (
    <div
      // the keyed gradient stands in only for an image that failed; a loading one sits on neutral muted
      className={cn(baseWrapper, ratioClass, error ? gradClass : 'bg-muted', 'bg-cover bg-center')}
      style={showBlur ? { backgroundImage: `url("${blurDataURL}")` } : undefined}
      aria-label={error ? `Image placeholder for ${alt}` : undefined}
      data-state={error ? 'error' : 'loaded'}
    >
      {!error && (
        <Image
          ref={imgRef}
          data-js-fade
          src={src}
          alt={alt}
          fill
          loading={priority ? 'eager' : 'lazy'}
          className={cn(
            'object-cover transition-opacity duration-300',
            radiusClass,
            className,
            !loaded && 'opacity-0',
          )}
          sizes={sizes}
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
        />
      )}
    </div>
  );
}

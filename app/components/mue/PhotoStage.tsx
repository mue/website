import Image from 'next/image';
import type { CSSProperties, ReactNode } from 'react';

import { COVER_PHOTOS } from '@/app/lib/cover-photos';
import { cn } from '@/app/lib/utils';

export const STAGE_PHOTO = COVER_PHOTOS[3];

type PhotoStageProps = {
  children: ReactNode;
  className?: string;
  /** Changes to the photo, such as a blur. */
  photoStyle?: CSSProperties;
  /** Shown in place of the photo. */
  background?: string;
  eager?: boolean;
};

/** A new tab's background to show parts of Mue on. */
export function PhotoStage({
  children,
  className,
  photoStyle,
  background,
  eager,
}: PhotoStageProps) {
  return (
    <div className={cn('relative isolate overflow-hidden bg-ink', className)}>
      {background ? (
        <span aria-hidden className="absolute inset-0 -z-1" style={{ background }} />
      ) : (
        <Image
          src={STAGE_PHOTO.src}
          alt=""
          fill
          sizes="(min-width: 1024px) 60vw, 100vw"
          loading={eager ? 'eager' : 'lazy'}
          className="-z-1 object-cover"
          style={photoStyle}
        />
      )}
      {children}
    </div>
  );
}

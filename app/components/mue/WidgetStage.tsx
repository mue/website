'use client';

import { Image as ImageIcon } from 'lucide-react';

import type { Card, Drawn } from '@mue/widget-kit/recipe';
import { WidgetView, type WidgetImageProps } from '@mue/widget-kit/view';

import { cn } from '@/app/lib/utils';

import { PhotoStage } from './PhotoStage';

/** Holds a picture's place without asking its site for it. */
export function PictureHolder({ alt, className }: WidgetImageProps) {
  return (
    <span className={cn(className, 'grid place-items-center')}>
      <ImageIcon role="img" aria-label={alt} className="size-1/4 max-h-10 opacity-45" />
    </span>
  );
}

type WidgetStageProps = {
  card: Card;
  view: Drawn | null;
  /** Whether pictures may be asked for. */
  pictures: boolean;
  empty: string;
  className?: string;
};

/** A custom widget on a photo, the way it sits on a new tab. */
export function WidgetStage({ card, view, pictures, empty, className }: WidgetStageProps) {
  return (
    <PhotoStage className={cn('grid place-items-center px-5 py-10', className)} eager>
      <div
        className={cn(
          'w-full max-w-[300px]',
          card === 'glass'
            ? 'rounded-[14px] bg-card/85 p-4 text-foreground shadow-[0_12px_32px_-12px_rgb(0_0_0/45%)] backdrop-blur-xl'
            : 'text-white [--widget-accent:currentColor] [text-shadow:0_1px_10px_rgb(0_0_0/45%)]',
        )}
      >
        {view ? (
          <WidgetView view={view} image={pictures ? undefined : PictureHolder} />
        ) : (
          <p className="py-4 text-center text-sm">{empty}</p>
        )}
      </div>
    </PhotoStage>
  );
}

'use client';

import { useLinkStatus } from 'next/link';
import { Loader2 } from 'lucide-react';

import { cn } from '@/app/lib/utils';

type LinkPendingIndicatorProps = {
  className?: string;
};

/**
 * Subtle inline pending indicator for dynamic `<Link>` navigations.
 * Delays appearance by 150ms so instant prefetched navigations never flicker.
 */
export function LinkPendingIndicator({ className }: LinkPendingIndicatorProps) {
  const { pending } = useLinkStatus();

  return (
    <span
      aria-hidden="true"
      className={cn(
        'pointer-events-none inline-flex transition-opacity duration-150',
        pending ? 'opacity-80 delay-150' : 'opacity-0',
        className,
      )}
    >
      <Loader2 className={cn('size-3.5', pending && 'animate-spin')} />
    </span>
  );
}

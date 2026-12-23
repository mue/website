'use client';

import type * as React from 'react';

import { Tooltip as UITooltip, TooltipProvider } from '@mue/ui/tooltip';
import { Tooltip as TooltipPrimitive } from 'radix-ui';

import { cn } from '@/app/lib/utils';

const TooltipRoot = TooltipPrimitive.Root;
const TooltipTrigger = TooltipPrimitive.Trigger;

function TooltipContent({
  className,
  sideOffset = 6,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Content>) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        sideOffset={sideOffset}
        className={cn(
          'z-50 rounded-sm bg-popover px-2.5 py-1.5 text-(length:--text-caption) font-medium text-popover-foreground shadow-(--shadow-menu) ring-1 ring-border',
          'duration-150 animate-in fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0',
          className,
        )}
        {...props}
      />
    </TooltipPrimitive.Portal>
  );
}

function Tooltip({
  content,
  ...props
}: { content: React.ReactNode } & Omit<React.ComponentProps<typeof UITooltip>, 'label'>) {
  return <UITooltip label={content} {...props} />;
}

export { TooltipProvider, TooltipRoot, TooltipTrigger, TooltipContent, Tooltip };

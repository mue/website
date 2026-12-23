import type * as React from 'react';

import { Textarea as UITextarea } from '@mue/ui/input';

import { cn } from '@/app/lib/utils';

export type TextareaProps = React.ComponentProps<'textarea'>;

function Textarea({ className, ...props }: TextareaProps) {
  return (
    <UITextarea
      data-slot="textarea"
      className={cn('text-base md:text-(length:--text-body)', className)}
      {...props}
    />
  );
}

export { Textarea };

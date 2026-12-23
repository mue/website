import type * as React from 'react';

import { Input as UIInput } from '@mue/ui/input';

import { cn } from '@/app/lib/utils';

// 16px on phones, because iOS zooms the page when a smaller field is focused.
function Input({ className, ...props }: React.ComponentProps<'input'>) {
  return (
    <UIInput
      data-slot="input"
      className={cn('text-base md:text-(length:--text-body)', className)}
      {...props}
    />
  );
}

export { Input };

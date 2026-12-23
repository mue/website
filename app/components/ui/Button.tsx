import type * as React from 'react';

import { Button as UIButton, buttonStyles, iconButtonStyles } from '@mue/ui/button';

import { cn } from '@/app/lib/utils';

const variants = {
  default: 'primary',
  destructive: 'destructive',
  outline: 'secondary',
  secondary: 'secondary',
  ghost: 'ghost',
  link: 'ghost',
} as const;

const sizes = {
  default: 'md',
  sm: 'sm',
  lg: 'lg',
  icon: 'md',
  'icon-lg': 'lg',
} as const;

type ButtonVariants = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
};

const linkStyles =
  'text-brand-ink underline-offset-4 hover:bg-transparent hover:text-brand-ink hover:underline';

// The focus ring is the same orange as a primary button, so it needs a gap to be seen.
const focusGap = 'focus-visible:ring-offset-2 focus-visible:ring-offset-background';

function buttonVariants({ variant = 'default', size = 'default', className }: ButtonVariants = {}) {
  const styles = size.startsWith('icon') ? iconButtonStyles : buttonStyles;

  return cn(
    styles({ variant: variants[variant], size: sizes[size] }),
    focusGap,
    variant === 'link' && linkStyles,
    className,
  );
}

function Button({
  variant = 'default',
  size = 'default',
  className,
  ...props
}: ButtonVariants & React.ComponentProps<'button'> & { asChild?: boolean }) {
  return (
    <UIButton
      data-slot="button"
      variant={variants[variant]}
      size={sizes[size]}
      className={buttonVariants({ variant, size, className })}
      {...props}
    />
  );
}

export { Button, buttonVariants };

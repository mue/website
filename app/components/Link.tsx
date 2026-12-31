'use client';

import NextLink, { type LinkProps } from 'next/link';
import type { ComponentPropsWithRef } from 'react';

import { useI18n } from '@/app/lib/i18n/client';

type Props<Route> = LinkProps<Route> & Omit<ComponentPropsWithRef<'a'>, 'href'>;

export default function Link<Route>({ href, ...props }: Props<Route>) {
  const { href: localized } = useI18n();

  return (
    <NextLink
      {...(props as ComponentPropsWithRef<'a'>)}
      href={(typeof href === 'string' ? localized(href) : href) as never}
    />
  );
}

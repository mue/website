import { nudgeStyles } from '@mue/ui/motion-styles';
import { cn } from '@/app/lib/utils';
import type { ReactNode } from 'react';

import type { LucideIcon } from 'lucide-react';
import { ArrowUpRight } from 'lucide-react';

type ContactCardProps = {
  href: string;
  icon: LucideIcon | ((props: { className?: string }) => ReactNode);
  title: string;
  description: string;
  handle?: string;
  external?: boolean;
};

export function ContactCard({
  href,
  icon: Icon,
  title,
  description,
  handle,
  external = false,
}: ContactCardProps) {
  return (
    <li>
      <a
        href={href}
        {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
        className="group grid grid-cols-[auto_1fr_auto] items-start gap-x-4 rounded-xl bg-muted/50 px-4 py-4 transition-colors hover:bg-muted"
      >
        <Icon className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground transition-colors group-hover:text-brand-ink" />

        <div className="min-w-0">
          <p className="font-semibold text-foreground">{title}</p>
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
          {handle && <p className="font-caption mt-2 truncate text-sm text-foreground">{handle}</p>}
        </div>

        <ArrowUpRight
          className={cn(
            'mt-0.5 h-4 w-4 shrink-0 text-muted-foreground group-hover:text-brand-ink',
            nudgeStyles.out,
          )}
        />
      </a>
    </li>
  );
}

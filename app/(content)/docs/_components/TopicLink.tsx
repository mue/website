import { nudgeStyles } from '@mue/ui/motion-styles';
import { cn } from '@/app/lib/utils';
import Link from 'next/link';

import { ArrowRight, ArrowUpRight } from 'lucide-react';

type Topic = { title: string; description: string; href: string };

export function TopicLink({ title, description, href }: Topic) {
  const external = href.startsWith('http');
  const file = /\.[a-z]+$/.test(href);
  const Icon = external ? ArrowUpRight : ArrowRight;
  const body = (
    <>
      <span className="flex items-center gap-2 font-semibold transition-colors group-hover:text-brand-ink">
        {title}
        <Icon className={cn('size-4 text-brand-ink', nudgeStyles[external ? 'out' : 'forward'])} />
      </span>
      <span className="mt-1 block text-[0.9375rem] text-muted-foreground">{description}</span>
    </>
  );
  const className =
    'group block h-full rounded-xl bg-muted/60 p-5 transition-colors hover:bg-muted';

  return (
    <li>
      {external ? (
        <a href={href} target="_blank" rel="noreferrer" className={className}>
          {body}
        </a>
      ) : file ? (
        <a href={href} className={className}>
          {body}
        </a>
      ) : (
        <Link href={href as any} className={className}>
          {body}
        </Link>
      )}
    </li>
  );
}

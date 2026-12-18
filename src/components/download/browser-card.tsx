import { ArrowUpRight } from 'lucide-react';
import type { IconType } from 'react-icons';

import { Button } from '@/components/ui/button';

type BrowserCardProps = {
  name: string;
  icon: IconType;
  store: string;
  url: string;
  version: string;
  isDetected?: boolean;
};

/** One store in the browser grid; the visitor's own browser gets the orange ring. */
export function BrowserCard({
  name,
  icon: Icon,
  store,
  url,
  version,
  isDetected = false,
}: BrowserCardProps) {
  return (
    <li
      className={`flex flex-col rounded-xl bg-card p-6 ${
        isDetected ? 'shadow-[0_0_0_2px_var(--brand)]' : 'shadow-[0_0_0_1px_var(--border)]'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-xl bg-muted">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </span>
        {isDetected && (
          <span className="rounded-full bg-brand/15 px-2.5 py-1 text-xs font-semibold text-brand-ink">
            Your browser
          </span>
        )}
      </div>
      <h3 className="mt-6 text-xl font-bold">{name}</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        {store} · <span className="tabular">{version}</span>
      </p>
      <Button className="mt-6 w-full" variant={isDetected ? 'brand' : 'outline'} asChild>
        <a href={url} target="_blank" rel="noreferrer">
          Add to {name}
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </Button>
    </li>
  );
}

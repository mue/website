import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { BrandIcon } from '@/app/components/BrandIcons';

type BrowserCardProps = {
  name: string;
  icon: BrandIcon;
  store: string;
  url: string;
  version: ReactNode;
  isDetected?: boolean;
};

/** One store in the browser list; the whole row links to the store. */
export function BrowserCard({
  name,
  icon: Icon,
  store,
  url,
  version,
  isDetected = false,
}: BrowserCardProps) {
  return (
    <li className="bg-card">
      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        className="group flex items-center gap-4 px-6 py-5 transition-colors hover:bg-secondary"
      >
        <Icon className="h-6 w-6 shrink-0" aria-hidden="true" />
        <span className="min-w-0">
          <span className="flex items-center gap-2 font-semibold">
            {name}
            {isDetected && (
              <span className="rounded-full bg-brand/15 px-2 py-0.5 text-xs font-semibold text-brand-ink">
                Your browser
              </span>
            )}
          </span>
          <span className="block text-sm text-muted-foreground">
            {store} · {version}
          </span>
        </span>
        <ArrowUpRight className="ml-auto h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </a>
    </li>
  );
}

import Link from 'next/link';

import type { LucideIcon } from 'lucide-react';
import { PackageOpen, Library, Sparkles } from 'lucide-react';

import { Button } from '@/app/components/ui/Button';

type EmptyStateProps = {
  icon?: LucideIcon;
  title: string;
  description: string;
  action?: {
    label: string;
    href: string;
  };
  secondaryAction?: {
    label: string;
    href: string;
  };
};

export function MarketplaceEmptyState({
  icon: Icon = PackageOpen,
  title,
  description,
  action,
  secondaryAction,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-md border border-dashed border-border bg-card p-12 text-center lg:p-16">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-md bg-muted/50">
        <Icon className="h-8 w-8 text-muted-foreground/70" />
      </div>

      <h3 className="mb-2 text-xl font-semibold text-foreground">{title}</h3>
      <p className="mb-6 max-w-md text-sm text-muted-foreground">{description}</p>

      {(action || secondaryAction) && (
        <div className="flex flex-wrap items-center justify-center gap-3">
          {action && (
            <Button asChild>
              <Link href={action.href as any}>{action.label}</Link>
            </Button>
          )}

          {secondaryAction && (
            <Button asChild variant="outline">
              <Link href={secondaryAction.href as any}>{secondaryAction.label}</Link>
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

export function NoCollectionItemsEmptyState() {
  return (
    <MarketplaceEmptyState
      icon={Library}
      title="No items in this collection yet"
      description="This collection doesn't currently have any items. Check back later or explore other collections."
      action={{
        label: 'Browse Collections',
        href: '/marketplace#collections',
      }}
      secondaryAction={{
        label: 'View All Items',
        href: '/marketplace',
      }}
    />
  );
}

export function NoContentEmptyState() {
  return (
    <MarketplaceEmptyState
      icon={Sparkles}
      title="No content available yet"
      description="This item doesn't have any content to display at the moment. Check back later for updates."
    />
  );
}

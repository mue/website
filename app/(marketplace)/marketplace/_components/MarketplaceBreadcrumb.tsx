import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

import { getMarketplaceTypeLabel, normalizeTypeForFilter } from '@/app/lib/marketplace';

type BreadcrumbProps =
  | {
      type: 'collection';
      collectionName: string;
    }
  | {
      type: 'collections';
    }
  | {
      type: 'item';
      itemType: string;
      itemName: string;
    }
  | {
      type: 'author';
      authorName: string;
    }
  | {
      type: 'authors';
    }
  | {
      type: 'category';
      categoryType: string;
    }
  | {
      type: 'create';
    };

type Crumb = { label: string; href?: string };

function crumbsFor(props: BreadcrumbProps): Crumb[] {
  const root: Crumb = { label: 'Marketplace', href: '/marketplace' };

  switch (props.type) {
    case 'collections':
      return [root, { label: 'Collections' }];
    case 'collection':
      return [
        root,
        { label: 'Collections', href: '/marketplace/collections' },
        { label: props.collectionName },
      ];
    case 'item':
      return [
        root,
        {
          label: getMarketplaceTypeLabel(props.itemType),
          href: `/marketplace?type=${normalizeTypeForFilter(props.itemType)}`,
        },
        { label: props.itemName },
      ];
    case 'authors':
      return [root, { label: 'Authors' }];
    case 'author':
      return [
        root,
        { label: 'Authors', href: '/marketplace/authors' },
        { label: props.authorName },
      ];
    case 'category':
      return [root, { label: getMarketplaceTypeLabel(props.categoryType) }];
    case 'create':
      return [root, { label: 'Create Item' }];
  }
}

/**
 * A back button to the page above, then the trail. Phones keep only the back step,
 * labelled with where it goes.
 */
export function MarketplaceBreadcrumb(props: BreadcrumbProps) {
  const crumbs = crumbsFor(props);
  const parent = [...crumbs].reverse().find((c, i) => i > 0 && c.href) ?? crumbs[0];

  return (
    <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-3 text-sm">
      <Link
        href={parent.href as any}
        aria-label={`Back to ${parent.label}`}
        className="group flex shrink-0 items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
      >
        <span className="grid h-8 w-8 place-items-center rounded-full ring-1 ring-border transition-colors group-hover:bg-muted group-hover:ring-foreground/25">
          <ArrowLeft className="h-4 w-4" />
        </span>
        <span className="font-medium sm:hidden">{parent.label}</span>
      </Link>

      <ol className="hidden min-w-0 items-center gap-2 sm:flex">
        {crumbs.map((crumb, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={`${crumb.label}-${i}`} className="flex min-w-0 items-center gap-2">
              {i > 0 && (
                <span aria-hidden className="text-muted-foreground/40">
                  /
                </span>
              )}
              {crumb.href && !last ? (
                <Link
                  href={crumb.href as any}
                  className="shrink-0 text-muted-foreground transition-colors hover:text-foreground"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span aria-current="page" className="truncate font-medium text-foreground">
                  {crumb.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

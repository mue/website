'use client';

import Link from '@/app/components/Link';
import { ArrowLeft } from 'lucide-react';

import { getMarketplaceTypeLabel, marketplaceFilterPath } from '@/app/lib/marketplace';
import { useI18n } from '@/app/lib/i18n/client';
import { useWords } from '@/app/lib/words/use-words';
import type { Translate } from '@/app/lib/i18n/translate';
import { DEFAULT_LOCALE } from '@/app/lib/i18n/locales';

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

type Words = { t: Translate; categoryOf: (type: string) => string };

function crumbsFor(props: BreadcrumbProps, { t, categoryOf }: Words): Crumb[] {
  const root: Crumb = { label: t('market.name'), href: '/marketplace' };
  const collections = t('market.collections');
  const authors = t('market.authors');

  switch (props.type) {
    case 'collections':
      return [root, { label: collections }];
    case 'collection':
      return [
        root,
        { label: collections, href: '/marketplace/collections' },
        { label: props.collectionName },
      ];
    case 'item':
      return [
        root,
        {
          label: categoryOf(props.itemType),
          href: marketplaceFilterPath(props.itemType),
        },
        { label: props.itemName },
      ];
    case 'authors':
      return [root, { label: authors }];
    case 'author':
      return [root, { label: authors, href: '/marketplace/authors' }, { label: props.authorName }];
    case 'category':
      return [root, { label: categoryOf(props.categoryType) }];
    case 'create':
      return [root, { label: t('market.create_item') }];
  }
}

export function MarketplaceBreadcrumb(props: BreadcrumbProps) {
  const { t } = useI18n();
  const { categoryOf } = useWords();

  // English here has always written these with capitals
  const label = t.locale === DEFAULT_LOCALE ? getMarketplaceTypeLabel : categoryOf;
  const crumbs = crumbsFor(props, { t, categoryOf: label });
  const parent = [...crumbs].reverse().find((c, i) => i > 0 && c.href) ?? crumbs[0];

  return (
    <nav aria-label={t('market.breadcrumb')} className="flex min-w-0 items-center gap-3 text-sm">
      <Link
        href={parent.href!}
        aria-label={t('market.back', { name: parent.label })}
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
                  href={crumb.href}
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

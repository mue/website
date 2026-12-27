'use client';

import type { ReactNode } from 'react';

import Link, { useLinkStatus } from 'next/link';
import { createPortal } from 'react-dom';
import { packActionStyles, PackCard as UIPackCard, packTitleStyles } from '@mue/ui/pack-card';
import { Check, Plus } from 'lucide-react';

import { Tooltip } from '@/app/components/ui/Tooltip';
import { cn } from '@/app/lib/utils';
import {
  describePackContents,
  getItemCategory,
  getMarketplaceTypeNoun,
  slugifyAuthor,
  type MarketplaceItemSummary,
} from '@/app/lib/marketplace';
import { useEmbed } from '@/app/lib/embed-context';

import { SaveButton } from './SaveButton';
import { ItemSkeleton } from './MarketplaceLoadingSkeleton';
import { packArt } from './PackSwatch';

type PackGridProps = {
  items: MarketplaceItemSummary[];
  hideAuthor?: boolean;
  empty?: ReactNode;
  className?: string;
};

export const gridStyles = (isEmbed: boolean) => {
  return cn(
    'grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3',
    isEmbed ? 'md:grid-cols-4' : 'lg:grid-cols-4 lg:gap-5',
  );
};

export function PackGrid({ items, hideAuthor = false, empty, className }: PackGridProps) {
  const { isEmbed } = useEmbed();

  if (items.length === 0 && empty) return <>{empty}</>;

  return (
    <ul role="list" className={cn(gridStyles(isEmbed), className)}>
      {items.map((item) => (
        <li key={item.id}>
          <PackCard item={item} hideAuthor={hideAuthor} />
        </li>
      ))}
    </ul>
  );
}

function OpeningVeil() {
  const { pending } = useLinkStatus();
  const { isEmbed } = useEmbed();

  if (isEmbed) {
    return (
      pending &&
      createPortal(
        <div className="fixed inset-0 z-50 animate-in overflow-hidden bg-background fill-mode-both fade-in delay-100 duration-150">
          <ItemSkeleton />
        </div>,
        document.body,
      )
    );
  }

  return (
    <span
      aria-hidden
      className={cn(
        'pointer-events-none absolute inset-0 rounded-(--radius-panel) bg-background/50 opacity-0 transition-opacity duration-200',
        pending && 'animate-pulse opacity-100 delay-150',
      )}
    />
  );
}

function AddToLibrary({ item, library }: { item: MarketplaceItemSummary; library: Set<string> }) {
  const { sendMessage } = useEmbed();

  if (library.has(item.id) || library.has(item.name)) {
    return (
      <Tooltip content="In your Library">
        <span
          role="img"
          aria-label="In your Library"
          className={cn(packActionStyles, 'cursor-default text-brand-ink')}
        >
          <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
        </span>
      </Tooltip>
    );
  }

  return (
    <Tooltip content="Add to Library">
      <button
        type="button"
        aria-label={`Add: ${item.display_name}`}
        onClick={() =>
          sendMessage('marketplace:item:install', {
            item: { id: item.id, name: item.name, display_name: item.display_name },
          })
        }
        className={packActionStyles}
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </Tooltip>
  );
}

function PackCard({ item, hideAuthor }: { item: MarketplaceItemSummary; hideAuthor: boolean }) {
  const { buildEmbedUrl, isPreview, library } = useEmbed();

  const href = buildEmbedUrl(
    `/marketplace/${getItemCategory(item.type)}/${encodeURIComponent(item.id)}`,
  );

  return (
    <UIPackCard
      {...packArt({
        name: item.display_name,
        icon: item.icon,
        iconUrl: item.icon_url,
        colour: item.colour,
      })}
      title={
        <h3 className="m-0 font-[inherit]">
          <Link href={href as any} className={packTitleStyles}>
            {item.display_name}
            <OpeningVeil />
          </Link>
        </h3>
      }
      byline={
        !hideAuthor &&
        item.author && (
          <>
            by{' '}
            <Link
              href={buildEmbedUrl(`/marketplace/author/${slugifyAuthor(item.author)}`) as any}
              className="relative z-1 hover:text-foreground hover:underline"
            >
              {item.author}
            </Link>
          </>
        )
      }
      caption={[getMarketplaceTypeNoun(item.type), describePackContents(item)]
        .filter(Boolean)
        .join(' · ')}
      mark={<SaveButton type={item.type} name={item.name} label={item.display_name} />}
      action={library && !isPreview && <AddToLibrary item={item} library={library} />}
    />
  );
}

'use client';

import { useState, useEffect } from 'react';

import Link from 'next/link';
import { Eye, Flag, Heart, Settings, Share2 } from 'lucide-react';

import Logo from '@/app/components/Logo';
import { Button } from '@/app/components/ui/Button';
import { Tooltip, TooltipProvider } from '@/app/components/ui/Tooltip';
import { AddButton } from '@/app/(marketplace)/marketplace/_components/AddButton';
import { ShareModal } from '@/app/(marketplace)/marketplace/_components/ShareModal';

import { useFavoritesContext } from '@/app/lib/favorites-context';
import { EMBED_PARAMS } from '@/app/lib/embed';
import { useEmbed } from '@/app/lib/embed-context';
import { cn } from '@/app/lib/utils';

interface ItemActionsProps {
  itemId: string;
  displayName: string;
  description?: string;
  category: string;
  itemType?: string;
  itemData?: any;
  isPreview?: boolean;
}

export function ItemActions({
  itemId,
  displayName,
  description,
  category,
  itemType,
  itemData,
  isPreview,
}: ItemActionsProps) {
  const { toggleFavorite, isFavorite } = useFavoritesContext();
  const { isEmbed, sendMessage } = useEmbed();
  // Mue shows what these change first, so they aren't added until someone agrees there
  const opensInMue = itemType === 'settings' || itemType === 'widget';
  const isItemFavorited = isFavorite(category, itemId);
  const [isInstalled, setIsInstalled] = useState(false);
  const [hasSettings, setHasSettings] = useState(false);

  useEffect(() => {
    if (!isEmbed) return;

    const handleMessage = (event: MessageEvent) => {
      if (event.data.type === 'marketplace:item:installed') {
        if (event.data.payload.id === itemId) {
          setIsInstalled(event.data.payload.installed);
          setHasSettings(event.data.payload.settings === true);
        }
      }
    };

    window.addEventListener('message', handleMessage);
    sendMessage('marketplace:item:check-installed', { id: itemId, type: itemType });
    return () => window.removeEventListener('message', handleMessage);
  }, [isEmbed, itemId, itemType, sendMessage]);

  const handleInstall = () => {
    sendMessage('marketplace:item:install', {
      item: itemData || { id: itemId, type: itemType, display_name: displayName, name: itemId },
    });
    if (!opensInMue) setIsInstalled(true);
  };

  const handleUninstall = () => {
    sendMessage('marketplace:item:uninstall', {
      item: itemData || { id: itemId, type: itemType, display_name: displayName, name: itemId },
    });
    setIsInstalled(false);
  };

  const handleReport = () => {
    const reportUrl = `https://github.com/mue/marketplace/issues/new?assignees=&labels=item%2Creport&projects=&template=item_issue_report.yml&title=%5BItem+Report%5D+${encodeURIComponent(displayName)}`;
    window.open(reportUrl, '_blank', 'noopener,noreferrer');
  };

  const url =
    typeof window !== 'undefined'
      ? (() => {
          const pageUrl = new URL(window.location.href);
          EMBED_PARAMS.forEach((name) => pageUrl.searchParams.delete(name));
          return pageUrl.toString();
        })()
      : '';

  const primary = 'flex-1 sm:flex-none';

  return (
    <TooltipProvider delayDuration={300}>
      <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
        {isEmbed ? (
          isPreview ? (
            <div className="flex h-11 items-center rounded-lg bg-muted px-4 text-sm text-muted-foreground">
              You can add this once Mue is set up
            </div>
          ) : opensInMue && !isInstalled ? (
            <Button size="lg" onClick={handleInstall} className={primary}>
              <Eye className="h-4 w-4" />
              {itemType === 'widget' ? 'Preview widget' : 'Preview setup'}
            </Button>
          ) : (
            <AddButton
              added={isInstalled}
              onAdd={handleInstall}
              onRemove={handleUninstall}
              className={primary}
            />
          )
        ) : itemType === 'widget' ? (
          <Button asChild size="lg" className={primary}>
            <Link href="/download">
              <Logo width={16} height={16} className="h-4 w-4" />
              Get Mue
            </Link>
          </Button>
        ) : (
          <Button asChild size="lg" className={primary}>
            <a
              href={`https://demo.muetab.com/#marketplace/${itemId}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Logo width={16} height={16} className="h-4 w-4" />
              Open in Mue
            </a>
          </Button>
        )}

        {isInstalled && hasSettings && !isPreview && (
          <Tooltip content="Settings">
            <Button
              variant="outline"
              size="icon-lg"
              onClick={() => sendMessage('marketplace:item:settings', { id: itemId })}
              aria-label="Settings"
            >
              <Settings className="h-4 w-4" />
            </Button>
          </Tooltip>
        )}

        <Tooltip content={isItemFavorited ? 'Favorited' : 'Add to Favorites'}>
          <Button
            variant="outline"
            size="icon-lg"
            onClick={() => toggleFavorite(category, itemId)}
            aria-pressed={isItemFavorited}
            aria-label={isItemFavorited ? 'Favorited' : 'Add to Favorites'}
            className={cn(isItemFavorited && 'bg-brand/10 ring-brand/50 hover:bg-brand/15')}
          >
            <Heart className={cn('h-4 w-4', isItemFavorited && 'fill-brand text-brand')} />
          </Button>
        </Tooltip>

        <ShareModal
          url={url}
          title={`${displayName} - Mue Marketplace`}
          description={description || `Check out ${displayName} on Mue Marketplace`}
          isEmbed={isEmbed}
          tooltip="Share"
          trigger={
            <Button variant="outline" size="icon-lg" aria-label="Share">
              <Share2 className="h-4 w-4" />
            </Button>
          }
        />

        <Tooltip content="Report">
          <Button variant="outline" size="icon-lg" onClick={handleReport} aria-label="Report">
            <Flag className="h-4 w-4" />
          </Button>
        </Tooltip>
      </div>
    </TooltipProvider>
  );
}

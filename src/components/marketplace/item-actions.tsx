'use client';

import { useState, useEffect } from 'react';

import { Flag, Heart, Share2, Download, Trash2 } from 'lucide-react';

import Logo from '@/components/logo';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipProvider } from '@/components/ui/tooltip';
import { ShareModal } from '@/components/marketplace/share-modal';

import { useFavoritesContext } from '@/lib/favorites-context';
import { useEmbed } from '@/lib/embed-context';
import { cn } from '@/lib/utils';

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
  const isItemFavorited = isFavorite(category, itemId);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    if (!isEmbed) return;

    const handleMessage = (event: MessageEvent) => {
      if (event.data.type === 'marketplace:item:installed') {
        if (event.data.payload.id === itemId) {
          setIsInstalled(event.data.payload.installed);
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
    setIsInstalled(true);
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
          pageUrl.searchParams.delete('embed');
          return pageUrl.toString();
        })()
      : '';

  const primary = 'h-11 flex-1 gap-2 rounded-lg px-6 text-sm font-semibold sm:flex-none';
  const iconButton = 'h-11 w-11 shrink-0 rounded-lg p-0';

  return (
    // one row like a store listing: the main action, then icon buttons for the rest
    <TooltipProvider delayDuration={300}>
      <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
        {isEmbed ? (
          isPreview ? (
            <div className="flex h-11 items-center rounded-lg bg-muted px-4 text-sm text-muted-foreground">
              Install unavailable in preview
            </div>
          ) : isInstalled ? (
            <Button variant="destructive" onClick={handleUninstall} className={primary}>
              <Trash2 className="h-4 w-4" />
              Uninstall
            </Button>
          ) : (
            <Button onClick={handleInstall} className={primary}>
              <Download className="h-4 w-4" />
              Install
            </Button>
          )
        ) : (
          <Button asChild className={primary}>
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

        <Tooltip content={isItemFavorited ? 'Favorited' : 'Add to Favorites'}>
          <Button
            variant="outline"
            onClick={() => toggleFavorite(category, itemId)}
            aria-pressed={isItemFavorited}
            aria-label={isItemFavorited ? 'Favorited' : 'Add to Favorites'}
            className={cn(
              iconButton,
              isItemFavorited && 'border-brand/50 bg-brand/10 hover:bg-brand/15',
            )}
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
            <Button variant="outline" aria-label="Share" className={iconButton}>
              <Share2 className="h-4 w-4" />
            </Button>
          }
        />

        <Tooltip content="Report">
          <Button
            variant="outline"
            onClick={handleReport}
            aria-label="Report"
            className={iconButton}
          >
            <Flag className="h-4 w-4" />
          </Button>
        </Tooltip>
      </div>
    </TooltipProvider>
  );
}

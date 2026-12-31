'use client';

import { useWords } from '@/app/lib/words/use-words';
import { useState, useEffect } from 'react';

import Link from '@/app/components/Link';
import { Eye, Flag, Bookmark, Settings, Share2 } from 'lucide-react';

import Logo from '@/app/components/Logo';
import { Button } from '@/app/components/ui/Button';
import { Tooltip, TooltipProvider } from '@/app/components/ui/Tooltip';
import { AddButton } from '@/app/[locale]/(marketplace)/marketplace/_components/AddButton';
import { ShareModal } from '@/app/[locale]/(marketplace)/marketplace/_components/ShareModal';

import { useSavedContext } from '@/app/lib/saved-context';
import { EMBED_PARAMS } from '@/app/lib/embed';
import { useEmbed } from '@/app/lib/embed-context';
import { cn } from '@/app/lib/utils';
import { useI18n } from '@/app/lib/i18n/client';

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
  const { toggleSaved, isSaved } = useSavedContext();
  const { isEmbed, sendMessage } = useEmbed();

  const { say } = useWords();
  const { t } = useI18n();

  const opensInMue = itemType === 'settings' || itemType === 'widget';
  const isItemSaved = isSaved(category, itemId);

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
    const reportUrl = `https://github.com/mue/marketplace/issues/new?assignees=&labels=item%2Creport&projects=&template=item_issue_report.yml&title=${encodeURIComponent(t('market.item.report', { name: displayName }))}`;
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
              {say('discover.item.after_setup')}
            </div>
          ) : opensInMue && !isInstalled ? (
            <Button size="lg" onClick={handleInstall} className={primary}>
              <Eye className="h-4 w-4" />
              {say(
                itemType === 'widget'
                  ? 'discover.item.preview_widget'
                  : 'discover.item.preview_setup',
              )}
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
              {t('market.item.get')}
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
              {t('market.item.open')}
            </a>
          </Button>
        )}

        {isInstalled && hasSettings && !isPreview && (
          <Tooltip content={say('discover.item.settings')}>
            <Button
              variant="outline"
              size="icon-lg"
              onClick={() => sendMessage('marketplace:item:settings', { id: itemId })}
              aria-label={say('discover.item.settings')}
            >
              <Settings className="h-4 w-4" />
            </Button>
          </Tooltip>
        )}

        <Tooltip content={say(isItemSaved ? 'discover.card.unsave' : 'discover.card.save')}>
          <Button
            variant="outline"
            size="icon-lg"
            onClick={() => toggleSaved(category, itemId)}
            aria-pressed={isItemSaved}
            aria-label={say('discover.card.save')}
            className={cn(isItemSaved && 'bg-brand/10 ring-brand/50 hover:bg-brand/15')}
          >
            <Bookmark className={cn('h-4 w-4', isItemSaved && 'fill-brand text-brand')} />
          </Button>
        </Tooltip>

        <ShareModal
          url={url}
          title={t('market.item.share_title', { name: displayName })}
          description={description || t('market.item.check_out', { name: displayName })}
          isEmbed={isEmbed}
          tooltip={say('discover.share.tooltip')}
          trigger={
            <Button variant="outline" size="icon-lg" aria-label={say('discover.share.tooltip')}>
              <Share2 className="h-4 w-4" />
            </Button>
          }
        />

        <Tooltip content={say('discover.item.report')}>
          <Button
            variant="outline"
            size="icon-lg"
            onClick={handleReport}
            aria-label={say('discover.item.report')}
          >
            <Flag className="h-4 w-4" />
          </Button>
        </Tooltip>
      </div>
    </TooltipProvider>
  );
}

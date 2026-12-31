'use client';

import { useWords } from '@/app/lib/words/use-words';
import { useEffect, useState } from 'react';

import { Skeleton } from '@/app/components/ui/Skeleton';
import { useEmbed } from '@/app/lib/embed-context';
import { trackMarketplaceView } from '@/app/server/api/marketplace-view';

import { DetailRow } from './DetailRow';
import { useI18n } from '@/app/lib/i18n/client';

interface ViewTrackerProps {
  itemId: string;
  initialViews?: number;
  initialDownloads?: number;
  itemType?: string;
  itemDisplayName?: string;
}

export function ViewTracker({
  itemId,
  initialViews = 0,
  initialDownloads = 0,
  itemType,
  itemDisplayName,
}: ViewTrackerProps) {
  const [views, setViews] = useState<number | null>(initialViews || null);
  const [downloads, setDownloads] = useState<number | null>(initialDownloads || null);

  const [isLoading, setIsLoading] = useState(true);
  const [hasTracked, setHasTracked] = useState(false);

  const { isEmbed, sendMessage } = useEmbed();
  const { say, language } = useWords();
  const { locale } = useI18n();

  useEffect(() => {
    if (hasTracked) return;

    const trackView = async () => {
      try {
        const data = await trackMarketplaceView({ data: { itemId } });

        if (data.views !== undefined) setViews(data.views);
        if (data.downloads !== undefined) setDownloads(data.downloads);
      } catch (error) {
        console.debug('View tracking unavailable:', error);
      } finally {
        setIsLoading(false);
      }
    };

    trackView();
    setHasTracked(true);

    if (isEmbed && itemType && itemDisplayName) {
      sendMessage('marketplace:item:view', {
        id: itemId,
        type: itemType,
        displayName: itemDisplayName,
      });
    }
  }, [itemId, hasTracked, isEmbed, sendMessage, itemType, itemDisplayName]);

  if (isLoading) {
    return [say('discover.item.details.views'), say('discover.item.details.downloads')].map(
      (label) => (
        <DetailRow
          key={label}
          label={label}
          value={<Skeleton className="my-0.5 h-4 w-10 rounded" />}
        />
      ),
    );
  }

  return (
    <>
      {views !== null && (
        <DetailRow
          label={say('discover.item.details.views')}
          value={views.toLocaleString(language ?? locale)}
        />
      )}
      {downloads !== null && (
        <DetailRow
          label={say('discover.item.details.downloads')}
          value={downloads.toLocaleString(language ?? locale)}
        />
      )}
    </>
  );
}

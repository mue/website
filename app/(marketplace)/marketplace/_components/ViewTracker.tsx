'use client';

import { useEffect, useState } from 'react';

import { Skeleton } from '@/app/components/ui/Skeleton';
import { useEmbed } from '@/app/lib/embed-context';
import { trackMarketplaceView } from '@/app/server/api/marketplace-view';

import { DetailRow } from './DetailRow';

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
    return ['Views', 'Downloads'].map((label) => (
      <DetailRow
        key={label}
        label={label}
        value={<Skeleton className="my-0.5 h-4 w-10 rounded" />}
      />
    ));
  }

  return (
    <>
      {views !== null && <DetailRow label="Views" value={views.toLocaleString()} />}
      {downloads !== null && <DetailRow label="Downloads" value={downloads.toLocaleString()} />}
    </>
  );
}

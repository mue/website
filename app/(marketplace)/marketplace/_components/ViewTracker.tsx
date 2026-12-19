'use client';

import { useEffect, useState } from 'react';

import { Skeleton } from '@/app/components/ui/Skeleton';
import { useEmbed } from '@/app/lib/embed-context';
import { trackMarketplaceView } from '@/app/server/api/marketplace-view';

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

  // rendered straight into the item page's number tiles, one tile per figure
  const tile = 'flex flex-col-reverse rounded-xl bg-muted px-4 py-3';

  if (isLoading) {
    return (
      <>
        {['Views', 'Downloads'].map((label) => (
          <div key={label} className={tile} aria-busy="true">
            <dt className="plate-caption">{label}</dt>
            <dd>
              <Skeleton className="my-1 h-5 w-10 rounded bg-background/60" />
            </dd>
          </div>
        ))}
      </>
    );
  }

  if (views === null && downloads === null) return null;

  return (
    <>
      {views !== null && (
        <div className={tile}>
          <dt className="plate-caption">Views</dt>
          <dd className="text-xl font-bold text-foreground tabular">{views.toLocaleString()}</dd>
        </div>
      )}
      {downloads !== null && (
        <div className={tile}>
          <dt className="plate-caption">Downloads</dt>
          <dd className="text-xl font-bold text-foreground tabular">
            {downloads.toLocaleString()}
          </dd>
        </div>
      )}
    </>
  );
}

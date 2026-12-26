'use client';

import { LoaderCircle, Radio } from 'lucide-react';

import { Button } from '@/app/components/ui/Button';

type LiveDataProps = {
  sites: string[];
  live: boolean;
  loading: boolean;
  failed?: string;
  needsLive: boolean;
  onStart: () => void;
};

const inWords = (sites: string[]) =>
  sites.length > 1 ? `${sites.slice(0, -1).join(', ')} and ${sites.at(-1)}` : sites[0];

/** Says where what is on screen comes from, and asks before contacting anyone. */
export function LiveData({ sites, live, loading, failed, needsLive, onStart }: LiveDataProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
      <p aria-live="polite" className="min-w-0 flex-1 basis-60 text-sm text-muted-foreground">
        {failed ? (
          <span className="text-destructive">{failed}</span>
        ) : live ? (
          loading ? (
            'Loading live data…'
          ) : (
            `Live from ${inWords(sites)}.`
          )
        ) : needsLive ? (
          'This needs live data to show.'
        ) : (
          'Showing a saved example.'
        )}
      </p>

      {(!live || failed) && (
        <Button variant="outline" size="sm" onClick={onStart}>
          <Radio />
          {failed ? 'Try again' : 'Show live data'}
        </Button>
      )}

      {live && loading && (
        <LoaderCircle
          aria-hidden
          className="size-4 animate-spin text-muted-foreground motion-reduce:animate-none"
        />
      )}
    </div>
  );
}

'use client';

import { LoaderCircle, Radio } from 'lucide-react';

import { Button } from '@/app/components/ui/Button';
import { listed } from '@/app/lib/i18n/translate';
import { useI18n } from '@/app/lib/i18n/client';

type LiveDataProps = {
  sites: string[];
  live: boolean;
  loading: boolean;
  failed?: string;
  needsLive: boolean;
  onStart: () => void;
};

export function LiveData({ sites, live, loading, failed, needsLive, onStart }: LiveDataProps) {
  const { t } = useI18n();
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
      <p aria-live="polite" className="min-w-0 flex-1 basis-60 text-sm text-muted-foreground">
        {failed ? (
          <span className="text-destructive">{failed}</span>
        ) : live ? (
          loading ? (
            t('widget_preview.loading')
          ) : (
            t('widget_preview.live', { sites: listed(t, sites) })
          )
        ) : needsLive ? (
          t('widget_preview.needs_live')
        ) : (
          t('widget_preview.saved')
        )}
      </p>

      {(!live || failed) && (
        <Button variant="outline" size="sm" onClick={onStart}>
          <Radio />
          {t(failed ? 'widget_preview.retry' : 'widget_preview.show')}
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

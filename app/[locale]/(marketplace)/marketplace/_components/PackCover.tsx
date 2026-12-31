'use client';

import { useState } from 'react';
import { FadeImage } from '@/app/components/ui/FadeImage';
import { PackSwatch } from './PackSwatch';

import { shownPhoto } from '@/app/lib/image-size';
import { cn } from '@/app/lib/utils';
import type { MarketplaceItemDetail } from '@/app/lib/marketplace';
import { useI18n } from '@/app/lib/i18n/client';

function tintedField(colour?: string) {
  return {
    backgroundColor: colour ? `color-mix(in srgb, ${colour} 38%, #14110f)` : '#1c1a18',
  };
}

type PackCoverProps = {
  name: string;
  icon?: string;
  iconUrl?: string;
  colour?: string;
  detail: MarketplaceItemDetail | null;
  className?: string;
  large?: boolean;
  screenshotUrl?: string;
};

export function PackCover({
  name,
  icon,
  iconUrl,
  colour,
  detail,
  className = 'aspect-[16/10]',
  large,
  screenshotUrl,
}: PackCoverProps) {
  const [screenshotFailed, setScreenshotFailed] = useState(false);

  const { t } = useI18n();

  if (screenshotUrl && !screenshotFailed) {
    return (
      <div className={cn('bg-muted', className)}>
        <FadeImage
          src={shownPhoto(screenshotUrl)}
          alt={t('market.item.preview_alt', { name })}
          className="h-full w-full object-cover"
          width={0}
          height={0}
          unoptimized
          onError={() => setScreenshotFailed(true)}
        />
      </div>
    );
  }

  const photos = (detail?.photos ?? [])
    .map((p) => p.url?.default ?? Object.values(p.url ?? {})[0])
    .filter(Boolean)
    .slice(0, 4);

  if (photos.length >= 4) {
    return (
      <div className={cn('grid grid-cols-2 grid-rows-2 gap-px bg-border', className)}>
        {photos.map((src) => (
          <FadeImage
            key={src}
            src={shownPhoto(src)}
            alt=""
            className="h-full w-full object-cover"
            width={0}
            height={0}
            unoptimized
          />
        ))}
      </div>
    );
  }

  if (photos.length > 0) {
    return (
      <div className={cn('bg-muted', className)}>
        <FadeImage
          src={shownPhoto(photos[0])}
          alt=""
          className="h-full w-full object-cover"
          width={0}
          height={0}
          unoptimized
        />
      </div>
    );
  }

  const quote =
    detail?.quotes?.find((q) => q.quote && q.quote.length <= 140) ?? detail?.quotes?.[0];

  if (quote) {
    return (
      <figure
        className={cn(
          'flex flex-col items-center justify-center gap-3 px-8 text-center text-white',
          className,
        )}
        style={tintedField(colour)}
      >
        <blockquote
          className={cn(
            'line-clamp-4 leading-snug font-medium text-balance',
            large ? 'max-w-xl text-2xl sm:text-3xl' : 'text-xl',
          )}
        >
          “{quote.quote}”
        </blockquote>
        {quote.author && <figcaption className="text-sm text-white/70">{quote.author}</figcaption>}
      </figure>
    );
  }

  const settings =
    !large && detail?.settings && typeof detail.settings === 'object' ? detail.settings : null;

  if (settings) {
    const rows = Object.entries(settings as Record<string, unknown>)
      .filter(([, v]) => ['string', 'number', 'boolean'].includes(typeof v))
      .slice(0, 5);

    return (
      <div
        className={cn('flex items-center gap-6 px-7 text-white', className)}
        style={tintedField(colour)}
      >
        <PackSwatch
          name={name}
          icon={icon}
          iconUrl={iconUrl}
          colour={colour}
          className="h-16 w-16 text-xl"
        />
        <dl className="min-w-0 flex-1 space-y-1.5 font-mono text-xs">
          {rows.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-3">
              <dt className="truncate text-white/60">{k}</dt>
              <dd className="shrink-0 truncate text-white">{String(v)}</dd>
            </div>
          ))}
        </dl>
      </div>
    );
  }

  return (
    <div className={cn('grid place-items-center', className)} style={tintedField(colour)}>
      <PackSwatch
        name={name}
        icon={icon}
        iconUrl={iconUrl}
        colour={colour}
        className={large ? 'h-28 w-28 text-3xl' : 'h-20 w-20 text-2xl'}
      />
    </div>
  );
}

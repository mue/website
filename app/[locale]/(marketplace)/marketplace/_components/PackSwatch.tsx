'use client';

import { PackTile, type PackImageProps } from '@mue/ui/pack-card';
import { ICON_NAMES, type IconName } from '@mue/widget-kit/recipe';
import { WidgetIcon } from '@mue/widget-kit/view';

import { FadeImage } from '@/app/components/ui/FadeImage';

import { sizedPhoto } from '@/app/lib/image-size';
import { cn } from '@/app/lib/utils';

const WIDGET_ICONS = new Set<string>(ICON_NAMES);

function asWidgetIconName(icon?: string): IconName | null {
  return icon && WIDGET_ICONS.has(icon) ? (icon as IconName) : null;
}

type PackArtInput = {
  name: string;
  icon?: string;
  iconUrl?: string;
  colour?: string;
};

type PackSwatchProps = PackArtInput & {
  className?: string;
};

export function PackImage({ alt = '', src, ...props }: PackImageProps) {
  return (
    <FadeImage
      alt={alt}
      width={80}
      height={80}
      unoptimized
      referrerPolicy="no-referrer"
      src={sizedPhoto(src, 240)}
      {...props}
    />
  );
}

function WidgetIconArt({ src, className }: PackImageProps) {
  return (
    <span
      aria-hidden
      className={cn(
        'grid shrink-0 place-items-center bg-background text-foreground [&_svg]:size-1/2',
        className,
      )}
    >
      <WidgetIcon name={src as IconName} />
    </span>
  );
}

export function packArt({ name, icon, iconUrl, colour }: PackArtInput) {
  const widgetIcon = !iconUrl ? asWidgetIconName(icon) : null;

  return widgetIcon
    ? { name, colour, src: widgetIcon, image: WidgetIconArt }
    : { name, colour, src: iconUrl, image: PackImage };
}

export function PackSwatch({ className, ...art }: PackSwatchProps) {
  return <PackTile {...packArt(art)} className={className} />;
}

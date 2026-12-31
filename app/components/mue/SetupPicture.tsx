import { ICON_NAMES, type IconName } from '@mue/widget-kit/recipe';
import type { Look, Setup } from '@mue/widget-kit/setup';
import { backdropOf } from '@mue/widget-kit/sketch';
import { SetupSketch } from '@mue/widget-kit/sketch-view';
import { WidgetIcon } from '@mue/widget-kit/view';
import type { CSSProperties } from 'react';

import { fontSheet, fontsOf } from '@/app/lib/setup-fonts';
import type { PackIcons, PackNames } from '@/app/lib/setup-words';

import { PhotoStage } from './PhotoStage';
import { SetupFonts } from './SetupFonts';

const FONT = 'var(--font-lexend-deca), sans-serif';
const ICONS = new Set<string>(ICON_NAMES);

function photoStyleOf(look: Look): CSSProperties {
  const { filter, blur } = backdropOf(look);

  return {
    filter: `${blur ? `blur(${blur / 2}px)` : ''} ${filter}`.trim() || undefined,
    scale: blur ? 1.06 : undefined,
  };
}

const iconOf = (icon: string | undefined) => {
  if (!icon || !ICONS.has(icon)) return undefined;

  return (size: string) => (
    <span className="flex [&_svg]:size-full" style={{ width: size, height: size }}>
      <WidgetIcon name={icon as IconName} />
    </span>
  );
};

type SetupPictureProps = {
  setup: Setup;
  label: string;
  names?: PackNames;
  icons?: PackIcons;
  className?: string;
  eager?: boolean;
};

export function SetupPicture({
  setup,
  label,
  names = {},
  icons = {},
  className,
  eager,
}: SetupPictureProps) {
  const { look = {} } = setup;
  const { photo } = backdropOf(look);
  const fonts = fontsOf(setup);

  const sketch = (
    <SetupSketch
      setup={setup}
      label={label}
      font={FONT}
      custom={(recipe) => {
        return Object.hasOwn(names, recipe)
          ? { title: names[recipe], icon: iconOf(icons[recipe]) }
          : undefined;
      }}
    />
  );

  return (
    <div className={className}>
      {fonts.length > 0 && <SetupFonts href={fontSheet(fonts)} />}

      {photo ? (
        <PhotoStage photoStyle={photoStyleOf(look)} eager={eager}>
          {sketch}
        </PhotoStage>
      ) : (
        sketch
      )}
    </div>
  );
}

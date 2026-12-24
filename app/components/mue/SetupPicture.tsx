import { SetupSketch } from '@mue/widget-kit/sketch-view';
import { sketchSetup } from '@mue/widget-kit/sketch';
import type { Look, Setup } from '@mue/widget-kit/setup';
import type { CSSProperties } from 'react';

import { uiTokens } from '@/app/lib/design-tokens.generated';

import { widgetTitle } from '@/app/lib/setup-words';

import { PhotoStage } from './PhotoStage';

const FILTERS: Record<string, (amount: number) => string> = {
  grayscale: (amount) => `grayscale(${amount}%)`,
  sepia: (amount) => `sepia(${amount}%)`,
  invert: (amount) => `invert(${amount}%)`,
  saturate: (amount) => `saturate(${amount}%)`,
  contrast: (amount) => `contrast(${amount}%)`,
};

const SEE_THROUGH = 'color-mix(in srgb, var(--card-solid) 78%, transparent)';

const COLOURS: Record<string, string> = {
  random_colour: 'linear-gradient(135deg, #7a5bb5, #6a4aa8)',
  random_gradient: 'linear-gradient(135deg, #ffb032, #dd3b67)',
};

function backgroundOf({ background = {} }: Look) {
  const { enabled, type, colour } = background;

  if (enabled === false) return 'var(--background)';
  if (type === 'colour') return colour ?? '#000';

  return type ? COLOURS[type] : undefined;
}

function photoStyleOf({ background = {} }: Look): CSSProperties {
  const { blur = 0, brightness = 90, filter = 'none', filterAmount = 0 } = background;
  const effect = Object.hasOwn(FILTERS, filter) ? FILTERS[filter](filterAmount) : '';

  return {
    filter: `blur(${blur / 6}px) brightness(${brightness}%) ${effect}`.trim(),
    // hides the soft edge a blur leaves
    scale: blur ? 1.06 : undefined,
  };
}

/** Cards let some of the photo through, like the ones in Mue. */
const themeStyle = (theme = 'auto') => {
  const tokens = theme === 'dark' || theme === 'light' ? Object.entries(uiTokens[theme]) : [];

  return Object.fromEntries(tokens.map(([name, value]) => [`--${name}`, value])) as CSSProperties;
};

const NARROWEST_LABEL = 150;

/** Names the cards, which otherwise all look the same. */
function Labels({ setup }: { setup: Setup }) {
  const { width, height, boxes } = sketchSetup(setup);
  const names = boxes.filter(
    (box) =>
      (box.kind === 'card' || box.kind === 'field') &&
      box.type !== 'group' &&
      box.width >= NARROWEST_LABEL,
  );

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${width} ${height}`}
      className="absolute inset-0 size-full fill-foreground text-[21px] font-medium max-sm:hidden"
    >
      {names.map((box, index) => (
        <text
          key={index}
          x={box.x + box.width / 2}
          y={box.y + box.height / 2}
          textAnchor="middle"
          dominantBaseline="central"
        >
          {widgetTitle({ type: box.type })}
        </text>
      ))}
    </svg>
  );
}

type SetupPictureProps = { setup: Setup; label: string; className?: string; eager?: boolean };

/** A drawing of a setup in its own looks: where things are, not what they say. */
export function SetupPicture({ setup, label, className, eager }: SetupPictureProps) {
  const { look = {} } = setup;

  return (
    <div style={themeStyle(look.theme)} className={className}>
      <div className="[--card-solid:var(--card)]">
        <PhotoStage
          className="aspect-[16/10] w-full"
          background={backgroundOf(look)}
          photoStyle={photoStyleOf(look)}
          eager={eager}
        >
          <SetupSketch
            setup={setup}
            label={label}
            background="transparent"
            className="drop-shadow-[0_2px_10px_rgb(0_0_0/18%)]"
            style={{ borderRadius: 0, '--card': SEE_THROUGH } as CSSProperties}
          />
          <Labels setup={setup} />
        </PhotoStage>
      </div>
    </div>
  );
}

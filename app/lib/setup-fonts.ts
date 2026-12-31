import type { GroupMember, Setup } from '@mue/widget-kit/setup';

const FONTS_URL = 'https://fonts.bunny.net';
const FAMILY = /^[\p{L}\p{N} '_-]{1,60}$/u;
const WEIGHT = /^[1-9]00$/;
const DEVICE_FONTS = ['system-ui', 'ui-rounded', 'serif', 'monospace', 'cursive'];
const MOST_FONTS = 4;

type Font = { family: string; weight: number };

const readFont = (font: unknown): Font | null => {
  const { family, weight } = (font ?? {}) as { family?: unknown; weight?: unknown };

  if (typeof family !== 'string' || !FAMILY.test(family) || DEVICE_FONTS.includes(family)) {
    return null;
  }

  return { family, weight: WEIGHT.test(String(weight)) ? Number(weight) : 400 };
};

const fontIn = ({ settings }: GroupMember) => readFont(settings?.font);

export function fontsOf({ look, widgets = [] }: Setup): Font[] {
  const members = widgets.flatMap((widget) => [widget, ...(widget.items ?? [])]);
  const fonts = [readFont(look?.widgetFont), ...members.map(fontIn)].filter((font) => !!font);

  return fonts
    .filter(({ family, weight }, index) => {
      return index === fonts.findIndex((font) => font.family === family && font.weight === weight);
    })
    .slice(0, MOST_FONTS);
}

export function fontSheet(fonts: Font[]) {
  const weights = new Map<string, Set<number>>();

  for (const { family, weight } of fonts) {
    weights.set(family, (weights.get(family) ?? new Set([400, 500, 600])).add(weight));
  }

  const families = [...weights].map(([family, chosen]) => {
    const list = [...chosen].sort((a, b) => a - b).join(';');
    return `family=${encodeURIComponent(family)}:wght@${list}`;
  });

  return `${FONTS_URL}/css2?${families.join('&')}&display=swap`;
}

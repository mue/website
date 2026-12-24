import type { GroupMember, Setup } from '@mue/widget-kit/setup';

type Values = Record<string, unknown>;

const WIDGETS: Record<string, string> = {
  search: 'Search bar',
  greeting: 'Greeting',
  time: 'Clock',
  date: 'Date',
  quicklinks: 'Quick links',
  quote: 'Quote',
  message: 'Message',
  weather: 'Weather',
  notes: 'Notes',
  todo: 'Todo list',
  countdown: 'Countdown',
  pomodoro: 'Pomodoro timer',
  news: 'News',
  embed: 'Website',
  group: 'Group',
  custom: 'Marketplace widget',
  refresh: 'Refresh button',
  maximise: 'Hide widgets button',
  settingsButton: 'Settings button',
};

const CLOCKS: Record<string, string> = {
  analogue: 'Analogue clock',
  percentageComplete: 'Day progress',
  verticalClock: 'Vertical clock',
  world: 'World clock',
};

/** Settings that hold somebody's own words or addresses, rather than how a widget looks. */
const CONTENT: Record<string, string[]> = {
  time: ['name', 'cities'],
  quicklinks: ['links', 'groups'],
  quote: ['custom'],
  message: ['messages'],
  notes: ['name'],
  todo: ['name'],
  pomodoro: ['name'],
  countdown: ['name', 'date', 'time'],
  news: ['name', 'feeds'],
  embed: ['name', 'url'],
  group: ['description'],
  custom: ['options'],
};

const settingsOf = ({ settings }: GroupMember) => settings ?? {};

function humanise(type: string) {
  const words = type.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[-_]/g, ' ');
  return words.charAt(0).toUpperCase() + words.slice(1).toLowerCase();
}

export type PackNames = Record<string, string>;

export function widgetTitle(widget: GroupMember, names: PackNames = {}) {
  const { type, recipe, show } = settingsOf(widget);

  if (widget.type === 'time') return CLOCKS[String(type)] ?? WIDGETS.time;
  if (widget.type === 'custom') return names[String(recipe)] ?? WIDGETS.custom;
  if (widget.type === 'quicklinks' && show === 'button') return 'Quick links button';

  return Object.hasOwn(WIDGETS, widget.type) ? WIDGETS[widget.type] : humanise(widget.type);
}

const DAY = /^\d{4}-\d{2}-\d{2}$/;

function sayValue(value: unknown): string[] {
  if (Array.isArray(value)) return value.flatMap(sayValue);

  if (typeof value === 'object' && value !== null) {
    const { name, title, quote, zone, url } = value as Values;
    const known = [name, title, quote].find((text) => typeof text === 'string' && text);
    if (known) return [String(known)];
    if (typeof zone === 'string') return [zone.split('/').at(-1)!.replace(/_/g, ' ')];

    return url ? sayValue(url) : Object.values(value).flatMap(sayValue);
  }

  if (typeof value === 'number') return [String(value)];
  if (typeof value !== 'string' || !value.trim()) return [];

  if (DAY.test(value) && !Number.isNaN(Date.parse(value))) {
    return [
      new Date(`${value}T12:00:00Z`).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
      }),
    ];
  }

  return [
    /^https?:/i.test(value) && URL.canParse(value)
      ? new URL(value).hostname.replace(/^www\./, '')
      : value,
  ];
}

/** The words and addresses a person put in a widget. */
export function widgetContent(widget: GroupMember): string[] {
  const settings = settingsOf(widget);
  const names = Object.hasOwn(CONTENT, widget.type) ? CONTENT[widget.type] : [];
  const paths = Object.keys(settings).filter((path) =>
    names.some((name) => path === name || path.startsWith(`${name}.`)),
  );

  return [...new Set(paths.flatMap((path) => sayValue(settings[path])))];
}

export const BUTTONS = ['refresh', 'maximise', 'settingsButton'];

export type SetupPart = { widget: GroupMember; group?: string };

/** Every widget of a setup, with what is in its groups. */
export function partsOf(widgets: Setup['widgets'] = []): SetupPart[] {
  return widgets.flatMap((widget): SetupPart[] => {
    if (!widget.items) return [{ widget }];

    const group = String(settingsOf(widget).description ?? '') || 'a group';
    return widget.items.map((item) => ({ widget: item, group }));
  });
}

const THEMES: Record<string, string> = {
  dark: 'Dark',
  light: 'Light',
  auto: 'Matches the browser',
};

const FILTERS: Record<string, string> = {
  grayscale: 'Black and white',
  sepia: 'Sepia',
  invert: 'Inverted',
  saturate: 'More colour',
  contrast: 'More contrast',
};

const SURFACES: Record<string, string> = { glass: 'Glass', solid: 'Solid', none: 'None' };

const TEXTURES: Record<string, string> = {
  dots: 'Dots',
  grid: 'Grid',
  lines: 'Lines',
  grain: 'Grain',
  vignette: 'Darker edges',
};

/** The looks a setup changes, as a name and a value. */
export function looksOf({ look }: Setup): Array<[name: string, value: string]> {
  if (!look) return [];

  const { theme, accent, widgetFont, widgetColour, animations } = look;
  const { widgetStyle, textShadow, surface, background = {} } = look;
  const { type, blur, brightness, filter, transition, photoInformation } = background;
  const found: Array<[string, string | false | undefined]> = [
    ['Theme', theme && THEMES[theme]],
    ['Accent colour', accent],
    ['Font', widgetFont?.family],
    ['Text colour', widgetColour],
    ['Widget background', surface?.background && SURFACES[surface.background]],
    ['Background', background.enabled === false && 'Off'],
    [
      'Background',
      type === 'colour'
        ? background.colour?.includes('gradient')
          ? 'A gradient'
          : 'One colour'
        : type === 'random_colour'
          ? 'A new colour each time'
          : type === 'random_gradient' && 'A new gradient each time',
    ],
    ['Texture', background.texture && TEXTURES[background.texture]],
    ['Movement', background.moving && 'Drifts slowly'],
    ['Blur', blur !== undefined && `${blur}%`],
    ['Brightness', brightness !== undefined && `${brightness}%`],
    ['Filter', filter && FILTERS[filter]],
    ['Fade between photos', transition === false && 'Off'],
    ['Photo information', photoInformation === false && 'Hidden'],
    ['Widget style', widgetStyle === 'legacy' && 'Classic'],
    ['Text shadow', textShadow === 'none' ? 'Off' : textShadow === 'old' && 'Outline'],
    ['Animations', animations === false && 'Off'],
  ];

  return found.filter((row): row is [string, string] => Boolean(row[1]));
}

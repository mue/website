import { kindOf, type GroupMember, type Setup } from '@mue/widget-kit/setup';

type Values = Record<string, unknown>;

const WIDGETS: Record<string, string> = {
  search: 'Search bar',
  greeting: 'Greeting',
  time: 'Clock',
  date: 'Date',
  quicklinks: 'Quick links',
  quote: 'Quote',
  quoteInfo: 'Quote author',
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
  photoArrows: 'Photo arrows',
};

const CLOCKS: Record<string, string> = {
  analogue: 'Analogue clock',
  percentageComplete: 'Day progress',
  verticalClock: 'Vertical clock',
  world: 'World clock',
};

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
export type PackIcons = Record<string, string>;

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

export function widgetContent(widget: GroupMember): string[] {
  const settings = settingsOf(widget);
  const names = Object.hasOwn(CONTENT, widget.type) ? CONTENT[widget.type] : [];
  const paths = Object.keys(settings).filter((path) =>
    names.some((name) => path === name || path.startsWith(`${name}.`)),
  );

  return [...new Set(paths.flatMap((path) => sayValue(settings[path])))];
}

export const BUTTONS = ['refresh', 'maximise', 'settingsButton', 'photoArrows'];

export type SetupPart = { widget: GroupMember; group?: string };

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
  custom: 'Its own colours',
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

export function looksOf({ look }: Setup): Array<[name: string, value: string]> {
  if (!look) return [];

  const { theme, accent, widgetFont, widgetColour, widgetSize, animations } = look;
  const { widgetStyle, textShadow, surface, background = {} } = look;
  const { type, blur, brightness, filter, transition, photoInformation } = background;

  const found: Array<[string, string | false | undefined]> = [
    ['Theme', theme && THEMES[theme]],
    ['Accent colour', accent],
    ['Font', widgetFont?.family],
    ['Text colour', widgetColour],
    ['Widget size', widgetSize !== undefined && `${widgetSize}%`],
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

const ADDRESS = /:\/\/|www\.|[\p{L}\p{N}-]\.\p{L}{2,}/iu;
const HIDDEN = /[\p{Cc}\p{Cf}]/gu;

export function safeName(name = '') {
  const clean = name.replace(HIDDEN, '').trim();
  return ADDRESS.test(clean) ? '' : clean;
}

const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

const listed = (names: string[]) => {
  return names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;
};

const inSentence = ([first = '', ...rest]: string[]) => {
  return listed([first, ...rest.map(lowerFirst)].filter(Boolean));
};

const MOST_NAMED = 4;

function widgetNames(setup: Setup) {
  const names = partsOf(setup.widgets)
    .map(({ widget }) => widget)
    .filter(({ type }) => Object.hasOwn(WIDGETS, type) && !BUTTONS.includes(type))
    .map((widget) => widgetTitle(widget));

  return [...new Set(names)].sort(
    (a, b) => Number(a === WIDGETS.search) - Number(b === WIDGETS.search),
  );
}

function lookWords({ look = {} }: Setup) {
  const { theme, widgetFont } = look;

  return [
    (theme === 'dark' || theme === 'light') && `${THEMES[theme]} theme`,
    widgetFont?.family && `${widgetFont.family} font`,
  ].filter((part): part is string => Boolean(part));
}

export function describeShared(setup: Setup): { title: string; description: string } {
  const names = widgetNames(setup);
  const more = names.length - MOST_NAMED;
  const name = safeName(setup.name);

  const some = inSentence([
    ...names.slice(0, more > 1 ? MOST_NAMED : names.length),
    ...(more > 1 ? [`${more} more`] : []),
  ]);

  const isWidget = kindOf(setup) === 'widgets';
  const only = names.length ? inSentence(names.slice(0, 3)) : 'A widget';

  const title = isWidget
    ? `${name || only} for your new tab`
    : name
      ? `“${name}”, a ${names.length ? 'setup' : 'look'} for Mue`
      : names.length
        ? `A new tab with ${lowerFirst(inSentence(names.slice(0, 3)))}`
        : 'A look for your new tab';

  const details = isWidget
    ? ['Shared with you from Mue']
    : [some, listed(lookWords(setup))].filter(Boolean);

  return {
    title,
    description: `${details.map((part) => `${part}. `).join('')}See how it looks and add it to Mue.`,
  };
}

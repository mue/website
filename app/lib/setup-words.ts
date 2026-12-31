import { kindOf, type GroupMember, type Setup } from '@mue/widget-kit/setup';

import { DEFAULT_LOCALE } from '@/app/lib/i18n/locales';
import { inEnglish, listed, type MessageKey, type Translate } from '@/app/lib/i18n/translate';

type Values = Record<string, unknown>;

const TYPES = [
  'search',
  'greeting',
  'time',
  'date',
  'quicklinks',
  'quote',
  'quoteInfo',
  'message',
  'weather',
  'notes',
  'todo',
  'countdown',
  'pomodoro',
  'news',
  'embed',
  'group',
  'custom',
  'refresh',
  'maximise',
  'settingsButton',
  'photoArrows',
] as const;

const CLOCKS = ['analogue', 'percentageComplete', 'verticalClock', 'world'] as const;

const among = <Value extends string>(values: readonly Value[], value: unknown): value is Value =>
  (values as readonly unknown[]).includes(value);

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

export function widgetTitle(widget: GroupMember, names: PackNames = {}, t: Translate = inEnglish) {
  const { type, recipe, show } = settingsOf(widget);

  if (widget.type === 'time') {
    return among(CLOCKS, type) ? t(`setup.clocks.${type}`) : t('setup.widgets.time');
  }

  if (widget.type === 'custom') return names[String(recipe)] ?? t('setup.widgets.custom');

  if (widget.type === 'quicklinks' && show === 'button') {
    return t('setup.widgets.quicklinks_button');
  }

  return among(TYPES, widget.type) ? t(`setup.widgets.${widget.type}`) : humanise(widget.type);
}

const DAY = /^\d{4}-\d{2}-\d{2}$/;

function sayValue(value: unknown, locale: string): string[] {
  if (Array.isArray(value)) return value.flatMap((one) => sayValue(one, locale));

  if (typeof value === 'object' && value !== null) {
    const { name, title, quote, zone, url } = value as Values;
    const known = [name, title, quote].find((text) => typeof text === 'string' && text);
    if (known) return [String(known)];
    if (typeof zone === 'string') return [zone.split('/').at(-1)!.replace(/_/g, ' ')];

    return url
      ? sayValue(url, locale)
      : Object.values(value).flatMap((one) => sayValue(one, locale));
  }

  if (typeof value === 'number') return [String(value)];
  if (typeof value !== 'string' || !value.trim()) return [];

  if (DAY.test(value) && !Number.isNaN(Date.parse(value))) {
    return [
      new Date(`${value}T12:00:00Z`).toLocaleDateString(locale, {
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

export function widgetContent(widget: GroupMember, locale = DEFAULT_LOCALE): string[] {
  const settings = settingsOf(widget);
  const names = Object.hasOwn(CONTENT, widget.type) ? CONTENT[widget.type] : [];
  const paths = Object.keys(settings).filter((path) =>
    names.some((name) => path === name || path.startsWith(`${name}.`)),
  );

  return [...new Set(paths.flatMap((path) => sayValue(settings[path], locale)))];
}

export const BUTTONS = ['refresh', 'maximise', 'settingsButton', 'photoArrows'];

export type SetupPart = { widget: GroupMember; group?: string };

export function partsOf(widgets: Setup['widgets'] = [], t: Translate = inEnglish): SetupPart[] {
  return widgets.flatMap((widget): SetupPart[] => {
    if (!widget.items) return [{ widget }];

    const group = String(settingsOf(widget).description ?? '') || t('setup.a_group');
    return widget.items.map((item) => ({ widget: item, group }));
  });
}

const THEMES = ['dark', 'light', 'auto', 'custom'] as const;
const FILTERS = ['grayscale', 'sepia', 'invert', 'saturate', 'contrast'] as const;
const SURFACES = ['glass', 'solid', 'none'] as const;
const TEXTURES = ['dots', 'grid', 'lines', 'grain', 'vignette'] as const;

export function looksOf(
  { look }: Setup,
  t: Translate = inEnglish,
): Array<[name: string, value: string]> {
  if (!look) return [];

  const { theme, accent, widgetFont, widgetColour, widgetSize, animations } = look;
  const { widgetStyle, textShadow, surface, background = {} } = look;
  const { type, blur, brightness, filter, transition, photoInformation } = background;

  const percent = (value: number) => t('setup.looks.percent', { value });
  const off = t('setup.looks.off');

  const found: Array<[MessageKey, string | false | undefined]> = [
    ['setup.looks.theme', among(THEMES, theme) && t(`setup.themes.${theme}`)],
    ['setup.looks.accent', accent],
    ['setup.looks.font', widgetFont?.family],
    ['setup.looks.text_colour', widgetColour],
    ['setup.looks.widget_size', widgetSize !== undefined && percent(widgetSize)],
    [
      'setup.looks.widget_background',
      among(SURFACES, surface?.background) && t(`setup.surfaces.${surface.background}`),
    ],
    ['setup.looks.background', background.enabled === false && off],
    [
      'setup.looks.background',
      type === 'colour'
        ? background.colour?.includes('gradient')
          ? t('setup.looks.gradient')
          : t('setup.looks.one_colour')
        : type === 'random_colour'
          ? t('setup.looks.new_colour')
          : type === 'random_gradient' && t('setup.looks.new_gradient'),
    ],
    [
      'setup.looks.texture',
      among(TEXTURES, background.texture) && t(`setup.textures.${background.texture}`),
    ],
    ['setup.looks.movement', background.moving && t('setup.looks.drifts')],
    ['setup.looks.blur', blur !== undefined && percent(blur)],
    ['setup.looks.brightness', brightness !== undefined && percent(brightness)],
    ['setup.looks.filter', among(FILTERS, filter) && t(`setup.filters.${filter}`)],
    ['setup.looks.fade', transition === false && off],
    ['setup.looks.photo_information', photoInformation === false && t('setup.looks.hidden')],
    ['setup.looks.widget_style', widgetStyle === 'legacy' && t('setup.looks.classic')],
    [
      'setup.looks.text_shadow',
      textShadow === 'none' ? off : textShadow === 'old' && t('setup.looks.outline'),
    ],
    ['setup.looks.animations', animations === false && off],
  ];

  return found
    .filter((row): row is [MessageKey, string] => Boolean(row[1]))
    .map(([name, value]) => [t(name), value]);
}

const ADDRESS = /:\/\/|www\.|[\p{L}\p{N}-]\.\p{L}{2,}/iu;
const HIDDEN = /[\p{Cc}\p{Cf}]/gu;

export function safeName(name = '') {
  const clean = name.replace(HIDDEN, '').trim();
  return ADDRESS.test(clean) ? '' : clean;
}

// Other languages keep their capitals: German writes every noun with one
const lowerFirst = (text: string, t: Translate) => {
  return t.locale === DEFAULT_LOCALE ? text.charAt(0).toLowerCase() + text.slice(1) : text;
};

const inSentence = ([first = '', ...rest]: string[], t: Translate) => {
  return listed(t, [first, ...rest.map((name) => lowerFirst(name, t))].filter(Boolean));
};

const MOST_NAMED = 4;

function widgetNames(setup: Setup, t: Translate) {
  const names = partsOf(setup.widgets, t)
    .map(({ widget }) => widget)
    .filter(({ type }) => among(TYPES, type) && !BUTTONS.includes(type))
    .map((widget) => widgetTitle(widget, {}, t));

  const search = t('setup.widgets.search');

  return [...new Set(names)].sort((a, b) => Number(a === search) - Number(b === search));
}

function lookWords({ look = {} }: Setup, t: Translate) {
  const { theme, widgetFont } = look;

  return [
    (theme === 'dark' || theme === 'light') &&
      t('setup.shared.theme', { theme: t(`setup.themes.${theme}`) }),
    widgetFont?.family && t('setup.shared.font', { font: widgetFont.family }),
  ].filter((part): part is string => Boolean(part));
}

export function describeShared(
  setup: Setup,
  t: Translate = inEnglish,
): { title: string; description: string } {
  const names = widgetNames(setup, t);
  const more = names.length - MOST_NAMED;
  const name = safeName(setup.name);

  const some = inSentence(
    [
      ...names.slice(0, more > 1 ? MOST_NAMED : names.length),
      ...(more > 1 ? [t('setup.more', { count: more })] : []),
    ],
    t,
  );

  const isWidget = kindOf(setup) === 'widgets';
  const only = names.length ? inSentence(names.slice(0, 3), t) : t('setup.shared.a_widget');

  const title = isWidget
    ? t('setup.shared.widget_title', { name: name || only })
    : name
      ? t(names.length ? 'setup.shared.named_setup' : 'setup.shared.named_look', { name })
      : names.length
        ? t('setup.shared.new_tab_with', {
            widgets: lowerFirst(inSentence(names.slice(0, 3), t), t),
          })
        : t('setup.shared.a_look');

  const details = isWidget
    ? [t('setup.shared.from_mue')]
    : [some, listed(t, lookWords(setup, t))].filter(Boolean);

  return {
    title,
    description: `${details.map((text) => t('setup.shared.sentence', { text })).join('')}${t('setup.shared.see')}`,
  };
}

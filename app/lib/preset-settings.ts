import type { MarketplaceItemDetail } from '@/app/lib/marketplace';

export type PresetSetting = { key: string; label: string; value: unknown };
export type PresetSettingGroup = { title: string; settings: PresetSetting[] };

// top-level item fields, used when an old preset keeps its settings at the root
const ITEM_FIELDS = new Set([
  'display_name',
  'name',
  'description',
  'icon_url',
  'screenshot_url',
  'type',
  'version',
  'author',
  'language',
  'photos',
  'quotes',
  'colour',
  'updated_at',
  'created_at',
  'in_collections',
  'id',
  'canonical_path',
  'keywords',
  'views',
  'downloads',
]);

// state the extension saved alongside the settings: not something a preset sets
const INTERNAL_KEYS = new Set([
  'undefined',
  'statsData',
  'installed',
  'firstRun',
  'showWelcome',
  'showReminder',
  'currentQuote',
  'currentBackground',
  'nextImage',
  'welcomeImage',
  'debugtimeout',
  'sortMarketplace',
  'author',
  'notes',
]);

// first match wins, so the more specific prefixes come first
const GROUPS: Array<[string, RegExp]> = [
  [
    'Layout',
    /^(order|theme|animations|tabName|language|font|textBorder|view$|navbar|toast|widget|zoom(?!Quicklinks|Quote))/i,
  ],
  ['Quick links', /^(quicklinks|zoomQuicklinks)/i],
  ['Search', /^(search|autocomplete|ddgProxy)/i],
  [
    'Weather',
    /^(weather|temp|location|showlocation|wind|humidity|cloudiness|atmospheric|mintemp|maxtemp)/i,
  ],
  ['Quote', /^(quote|zoomQuote|authorLink|copyButton|tweetButton|favouriteQuote)/i],
  ['Greeting', /^(greeting|defaultGreeting|birthday|events|message)/i],
  [
    'Time and date',
    /^(time|hourHand|minuteHand|secondHand|seconds|zero|ampm|date|dayofweek|weeknumber|shortFormat|longFormat|timezone)/i,
  ],
  [
    'Background',
    /^(background|bg|blur|brightness|customBackground|api(Categories|Quality)|photoInformation|refresh|offlineMode|favouriteEnabled)/i,
  ],
];

// keys the extension spells as one lowercase word
const LABELS: Record<string, string> = {
  quicklinksnewtab: 'Open in new tab',
  quicklinksenabled: 'Quick links',
  quicklinks: 'Links',
  quicklinkstooltip: 'Tooltips',
  quicklinksddgProxy: 'DuckDuckGo proxy',
  zoomQuicklinks: 'Size',
  zoomQuote: 'Size',
  ddgProxy: 'DuckDuckGo proxy',
  tempformat: 'Temperature unit',
  timeformat: 'Time format',
  datezero: 'Leading zero in date',
  datenth: 'Ordinal suffix',
  dayofweek: 'Day of week',
  weeknumber: 'Week number',
  windspeed: 'Wind speed',
  showlocation: 'Show location',
  atmosphericpressure: 'Atmospheric pressure',
  mintemp: 'Min temperature',
  maxtemp: 'Max temperature',
  weatherdescription: 'Description',
  weatherEnabled: 'Weather',
  weatherType: 'Detail level',
  birthdayenabled: 'Birthday',
  birthdayage: 'Show age',
  fontweight: 'Font weight',
  fontstyle: 'Font style',
  fontGoogle: 'Google font',
  bgtransition: 'Transition',
  apiQuality: 'Image quality',
  apiCategories: 'Categories',
  backgroundAPI: 'Source',
  backgroundType: 'Type',
  quotelanguage: 'Language',
  quoteType: 'Source',
  tabName: 'Tab name',
  order: 'Widget order',
  zero: 'Leading zero',
  quote: 'Quote',
  time: 'Clock',
  date: 'Date',
  greeting: 'Greeting',
  message: 'Message',
  messages: 'Messages',
  view: 'Show in view mode',
  notesEnabled: 'Notes',
  notesPinned: 'Pin notes',
  stats: 'Usage stats',
};

function humanise(key: string): string {
  if (LABELS[key]) return LABELS[key];
  const words = key
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/_/g, ' ')
    .toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

/** The settings a preset applies, minus saved state, grouped the way the extension's settings are. */
export function getPresetSettingGroups(data: MarketplaceItemDetail): PresetSettingGroup[] {
  const entries =
    data.settings && typeof data.settings === 'object'
      ? Object.entries(data.settings as Record<string, unknown>)
      : Object.entries(data).filter(([key]) => !ITEM_FIELDS.has(key));

  const groups = new Map<string, PresetSetting[]>();
  for (const [title] of GROUPS) groups.set(title, []);
  groups.set('Other', []);

  for (const [key, value] of entries) {
    if (INTERNAL_KEYS.has(key)) continue;
    const title = GROUPS.find(([, pattern]) => pattern.test(key))?.[0] ?? 'Other';
    groups.get(title)!.push({ key, label: humanise(key), value });
  }

  return [...groups]
    .filter(([, settings]) => settings.length > 0)
    .map(([title, settings]) => ({
      title,
      // widget order leads its group; the rest read alphabetically
      settings: settings.sort((a, b) =>
        a.key === 'order' ? -1 : b.key === 'order' ? 1 : a.label.localeCompare(b.label),
      ),
    }));
}

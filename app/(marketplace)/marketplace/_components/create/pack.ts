/**
 * The pack file the creator writes, and the checks it has to pass.
 *
 * Two validators decide whether a pack works, and they disagree:
 * - mue/marketplace (scripts/utils.ts validateItem) needs name, description and author, an icon
 *   for photo packs, at least one photo or quote, and http(s) URLs.
 * - the extension's sideload (mue/mue features/marketplace/views/Added.jsx) also needs a type and
 *   a version, a photographer and location on photos and an author on quotes.
 * A pack has to pass both: authors test it by sideloading before they submit it.
 */

import type { AddonType, Draft, Photo, Quote } from './types';

export const TYPE_FOLDERS: Record<AddonType, string> = {
  photos: 'photo_packs',
  quotes: 'quote_packs',
  settings: 'preset_settings',
};

export const TYPE_NOUNS: Record<AddonType, string> = {
  photos: 'Photo pack',
  quotes: 'Quote pack',
  settings: 'Preset',
};

/** Whether a field path is the given one or inside it: "photos.2.url" is under "photos.2". */
export const isUnder = (path: string, prefix: string) =>
  path === prefix || path.startsWith(`${prefix}.`);

/** Sent with a field path when something outside a section needs that field on screen. */
export const REVEAL_EVENT = 'mue-creator-reveal';

/** A local id for a photo or quote row. */
export function uid() {
  return Math.random().toString(36).slice(2, 10);
}

export function emptyDraft(type: AddonType = 'photos'): Draft {
  return {
    type,
    name: '',
    description: '',
    author: '',
    version: '1.0.0',
    icon_url: '',
    screenshot_url: '',
    keywords: [],
    language: 'en',
    photos: [],
    quotes: [],
    settings: null,
    personalKeys: [],
  };
}

// ---------------------------------------------------------------------------------------------
// Preset settings: an export from the extension is all of localStorage, not just preferences.

/** Saved state the extension keeps beside the settings: never part of a preset. */
const INTERNAL_KEYS = new Set([
  'undefined',
  'language',
  'statsData',
  'statsdata',
  'installed',
  'enabledPacks',
  'uninstalledPacks',
  'photo_packs',
  'quote_packs',
  'backup_settings',
  'api_pack_cache',
  'api_packs_ready',
  'api_migration_completed',
  'defaultPacksNeedInstall',
  'firstRun',
  'showWelcome',
  'showReminder',
  'currentQuote',
  'currentBackground',
  'nextImage',
  'nextquote',
  'welcomeImage',
  'welcomePreview',
  'quoteQueue',
  'quoteStartTime',
  'backgroundStartTime',
  'backgroundchange',
  'quotechange',
  'oldBackgroundType',
  'oldQuoteType',
  'customBackgroundMigrated',
  'customBackgroundCount',
  'achievements',
  'achievementTimestamps',
  'addonsViewType',
  'sidebarCollapsed',
  'sortMarketplace',
  'quicklinks_version',
  'debugtimeout',
]);
const INTERNAL_PREFIXES = ['photopack_settings_'];

/** Things about the person who exported: left out unless the author opts each one back in. */
export const PERSONAL_KEYS: Record<string, string> = {
  greetingName: 'Your name in the greeting',
  birthday: 'Your birthday',
  location: 'Your weather location',
  notes: 'Your notes',
  todo: 'Your to-do list',
  quicklinks: 'Your quick links',
  quicklinks_groups: 'Your quick link groups',
  quicklinks_config: 'Your quick link layout',
  applinks: 'Your app links',
  customBackground: 'Your own background images',
  customQuote: 'Your own quotes',
  customEvents: 'Your events',
  messages: 'Your messages',
  favourite: 'Your favourite background',
  favouriteQuote: 'Your favourite quote',
  customWidgets: 'Your custom widgets',
};

export type SettingsSplit = {
  kept: [string, unknown][];
  personal: [string, unknown][];
  dropped: string[];
};

export function splitSettings(settings: Record<string, unknown> | null): SettingsSplit {
  const split: SettingsSplit = { kept: [], personal: [], dropped: [] };
  if (!settings) return split;

  for (const [key, value] of Object.entries(settings)) {
    if (INTERNAL_KEYS.has(key) || INTERNAL_PREFIXES.some((p) => key.startsWith(p))) {
      split.dropped.push(key);
    } else if (key in PERSONAL_KEYS) {
      split.personal.push([key, value]);
    } else {
      split.kept.push([key, value]);
    }
  }
  return split;
}

// ---------------------------------------------------------------------------------------------
// The pack itself

const isBlankPhoto = (p: Photo) => !p.photographer.trim() && !p.location.trim() && !p.url.trim();
const isBlankQuote = (q: Quote) => !q.quote.trim() && !q.author.trim();

/** The pack as the marketplace stores it, keys in the order its files use. */
export function buildPack(draft: Draft): Record<string, unknown> {
  const pack: Record<string, unknown> = {
    name: draft.name.trim(),
    description: draft.description.trim(),
    type: draft.type,
    version: draft.version.trim(),
    author: draft.author.trim(),
    keywords: draft.keywords,
  };

  if (draft.type === 'quotes' && draft.language.trim()) pack.language = draft.language.trim();
  if (draft.type === 'photos' || draft.icon_url.trim()) pack.icon_url = draft.icon_url.trim();
  if (draft.screenshot_url.trim()) pack.screenshot_url = draft.screenshot_url.trim();

  if (draft.type === 'photos') {
    pack.photos = draft.photos
      .filter((p) => !isBlankPhoto(p))
      .map((p) => ({
        photographer: p.photographer.trim(),
        location: p.location.trim(),
        url: { default: p.url.trim() },
      }));
  } else if (draft.type === 'quotes') {
    pack.quotes = draft.quotes
      .filter((q) => !isBlankQuote(q))
      .map((q) => ({ quote: q.quote.trim(), author: q.author.trim() }));
  } else {
    const { kept, personal } = splitSettings(draft.settings);
    pack.settings = Object.fromEntries([
      ...kept,
      ...personal.filter(([key]) => draft.personalKeys.includes(key)),
    ]);
  }

  return pack;
}

export function packFileName(name: string): string {
  const slug = name
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '_')
    .replace(/[^a-z0-9_]/g, '');
  return `${slug || 'my_pack'}.json`;
}

// ---------------------------------------------------------------------------------------------
// The file as text, line by line, each line knowing which field it came from.

export type FileLine = { text: string; path: string };

const INDENT = '  ';

function serialise(
  value: unknown,
  path: string,
  depth: number,
  prefix: string,
  comma: string,
  out: FileLine[],
) {
  const pad = INDENT.repeat(depth);

  // short lists of plain values stay on one line, as the marketplace's own files keep keywords
  const inline =
    Array.isArray(value) && value.every((v) => typeof v !== 'object' || v === null);

  if (value && typeof value === 'object' && !inline) {
    const entries = Array.isArray(value)
      ? value.map((v, i) => [String(i), v] as const)
      : Object.entries(value);
    const [open, close] = Array.isArray(value) ? ['[', ']'] : ['{', '}'];

    if (entries.length === 0) {
      out.push({ text: `${pad}${prefix}${open}${close}${comma}`, path });
      return;
    }

    out.push({ text: `${pad}${prefix}${open}`, path });
    entries.forEach(([key, child], i) => {
      const childPrefix = Array.isArray(value) ? '' : `${JSON.stringify(key)}: `;
      const childPath = path ? `${path}.${key}` : key;
      serialise(child, childPath, depth + 1, childPrefix, i < entries.length - 1 ? ',' : '', out);
    });
    out.push({ text: `${pad}${close}${comma}`, path });
    return;
  }

  const text = inline
    ? `[${(value as unknown[]).map((v) => JSON.stringify(v)).join(', ')}]`
    : JSON.stringify(value);
  out.push({ text: `${pad}${prefix}${text}${comma}`, path });
}

export function packLines(pack: Record<string, unknown>): FileLine[] {
  const out: FileLine[] = [];
  serialise(pack, '', 0, '', '', out);
  return out;
}

export function packText(pack: Record<string, unknown>): string {
  return `${packLines(pack)
    .map((l) => l.text)
    .join('\n')}\n`;
}

// ---------------------------------------------------------------------------------------------
// Checks

export type Issue = {
  level: 'error' | 'warning';
  /** The field it belongs to, as a path into the draft: "name", "photos.3.location". */
  path: string;
  message: string;
};

const isHttpUrl = (url: string) => {
  try {
    return /^https?:$/.test(new URL(url).protocol);
  } catch {
    return false;
  }
};

export function checkPack(draft: Draft): Issue[] {
  const issues: Issue[] = [];
  const error = (path: string, message: string) => issues.push({ level: 'error', path, message });
  const warn = (path: string, message: string) => issues.push({ level: 'warning', path, message });

  if (!draft.name.trim()) error('name', 'Give the pack a name.');
  if (!draft.description.trim()) error('description', 'Describe what the pack holds.');
  if (!draft.author.trim()) error('author', 'Add your name or handle as the author.');
  if (!draft.version.trim()) error('version', 'Mue won’t sideload a pack without a version.');
  else if (!/^\d+\.\d+\.\d+$/.test(draft.version.trim()))
    warn('version', 'Use three numbers, like 1.0.0.');

  if (draft.type === 'photos' && !draft.icon_url.trim())
    error('icon_url', 'Photo packs need an icon for their listing.');
  else if (draft.icon_url.trim() && !isHttpUrl(draft.icon_url.trim()))
    error('icon_url', 'The icon URL has to start with https://.');
  else if (!draft.icon_url.trim())
    warn('icon_url', 'Without an icon, the listing shows your initials.');

  if (draft.screenshot_url.trim() && !isHttpUrl(draft.screenshot_url.trim()))
    error('screenshot_url', 'The screenshot URL has to start with https://.');

  if (draft.keywords.length === 0)
    warn('keywords', 'Add a few keywords: marketplace search matches on them.');

  if (draft.type === 'photos') {
    const photos = draft.photos.filter((p) => !isBlankPhoto(p));
    if (photos.length === 0) error('photos', 'Add at least one photo.');
    const seen = new Set<string>();
    draft.photos.forEach((p, i) => {
      if (isBlankPhoto(p)) return;
      const url = p.url.trim();
      if (!url) error(`photos.${i}.url`, `Photo ${i + 1} has no image URL.`);
      else if (!isHttpUrl(url)) error(`photos.${i}.url`, `Photo ${i + 1}’s URL has to start with https://.`);
      else if (seen.has(url)) warn(`photos.${i}.url`, `Photo ${i + 1} is already in the pack.`);
      seen.add(url);
      if (!p.photographer.trim())
        error(`photos.${i}.photographer`, `Credit the photographer of photo ${i + 1}.`);
      if (!p.location.trim())
        error(`photos.${i}.location`, `Say where photo ${i + 1} was taken; Mue shows it.`);
    });
  }

  if (draft.type === 'quotes') {
    if (draft.quotes.filter((q) => !isBlankQuote(q)).length === 0)
      error('quotes', 'Add at least one quote.');
    if (!draft.language.trim()) warn('language', 'Say which language the quotes are in.');
    const seen = new Set<string>();
    draft.quotes.forEach((q, i) => {
      if (isBlankQuote(q)) return;
      const text = q.quote.trim();
      if (!text) error(`quotes.${i}.quote`, `Quote ${i + 1} has no text.`);
      else if (seen.has(text.toLowerCase()))
        warn(`quotes.${i}.quote`, `Quote ${i + 1} is already in the pack.`);
      seen.add(text.toLowerCase());
      if (!q.author.trim()) error(`quotes.${i}.author`, `Say who said quote ${i + 1}.`);
    });
  }

  if (draft.type === 'settings') {
    if (!draft.settings) error('settings', 'Load a settings file exported from Mue.');
    else if (Object.keys(buildPack(draft).settings as object).length === 0)
      error('settings', 'None of the loaded settings can go in a preset.');
  }

  return issues;
}

// ---------------------------------------------------------------------------------------------
// Getting a pack into GitHub

// GitHub turns away very long URLs, so big packs are uploaded as a file instead of prefilled
const MAX_PREFILL_URL = 7000;

export function submitTarget(draft: Draft, text: string): { url: string; prefilled: boolean } {
  const base = `https://github.com/mue/marketplace`;
  const folder = TYPE_FOLDERS[draft.type];
  const prefill = `${base}/new/main/data/${folder}?filename=${encodeURIComponent(
    packFileName(draft.name),
  )}&value=${encodeURIComponent(text)}`;

  return prefill.length <= MAX_PREFILL_URL
    ? { url: prefill, prefilled: true }
    : { url: `${base}/upload/main/data/${folder}`, prefilled: false };
}

// ---------------------------------------------------------------------------------------------
// Opening a file

const str = (v: unknown) => (typeof v === 'string' ? v : '');

/** A pack file to keep editing, or a settings export from Mue to turn into a preset. */
export function readFile(json: unknown, current: Draft): Draft | null {
  if (!json || typeof json !== 'object' || Array.isArray(json)) return null;
  const file = json as Record<string, unknown>;
  const type = file.type;

  if (type === 'photos' || type === 'quotes' || type === 'settings') {
    const draft = emptyDraft(type);
    return {
      ...draft,
      name: str(file.name),
      description: str(file.description),
      author: str(file.author),
      version: str(file.version) || draft.version,
      icon_url: str(file.icon_url),
      screenshot_url: str(file.screenshot_url),
      keywords: Array.isArray(file.keywords) ? file.keywords.filter((k) => typeof k === 'string') : [],
      language: str(file.language) || draft.language,
      photos: Array.isArray(file.photos)
        ? file.photos.map((p: Record<string, unknown>) => ({
            id: uid(),
            photographer: str(p?.photographer),
            location: str(p?.location),
            url: str((p?.url as Record<string, unknown>)?.default ?? p?.url),
          }))
        : [],
      quotes: Array.isArray(file.quotes)
        ? file.quotes.map((q: Record<string, unknown>) => ({
            id: uid(),
            quote: str(q?.quote),
            author: str(q?.author),
          }))
        : [],
      settings:
        file.settings && typeof file.settings === 'object'
          ? (file.settings as Record<string, unknown>)
          : null,
      // a published preset already chose what to share
      personalKeys:
        file.settings && typeof file.settings === 'object' ? Object.keys(file.settings) : [],
    };
  }

  // no pack type: an export from Mue's settings, which is a flat map of its storage
  if (!('name' in file) && Object.keys(file).length > 0) {
    return { ...current, type: 'settings', settings: file, personalKeys: [] };
  }

  return null;
}

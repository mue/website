import { checkWidgetItem } from '@mue/widget-kit/item';
import { buildRequests, checkRecipe, readOptions, type Recipe } from '@mue/widget-kit/recipe';
import { readItems, readSetup } from '@mue/widget-kit/setup';

import { lineOf, readJson } from './read-json';
import { recipeText } from './recipe-text';
import type { AddonType, Draft, Photo, Quote, WidgetDraft } from './types';

export const TYPE_FOLDERS: Record<AddonType, string> = {
  widget: 'widgets',
  photos: 'photo_packs',
  quotes: 'quote_packs',
  settings: 'preset_settings',
};

export const TYPE_NOUNS: Record<AddonType, string> = {
  widget: 'Widget',
  photos: 'Photo pack',
  quotes: 'Quote pack',
  settings: 'Setup',
};

export const isUnder = (path: string, prefix: string) => {
  return path === prefix || path.startsWith(`${prefix}.`) || path.startsWith(`${prefix}[`);
};

export const REVEAL_EVENT = 'mue-creator-reveal';

export function uid() {
  return Math.random().toString(36).slice(2, 10);
}

export const FIRST_RECIPE = `{
  "v": 1,
  "view": [
    { "label": "Today" },
    { "value": "{now | date:weekday}" }
  ]
}
`;

export const emptyWidget = (): WidgetDraft => ({
  icon: 'sparkles',
  colour: '#46566b',
  recipe: FIRST_RECIPE,
  items: null,
  sample: null,
  sampleFor: '',
});

export function emptyDraft(type: AddonType = 'widget'): Draft {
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
    setup: null,
    widget: emptyWidget(),
  };
}

const isBlankPhoto = (p: Photo) => !p.photographer.trim() && !p.location.trim() && !p.url.trim();
const isBlankQuote = (q: Quote) => !q.quote.trim() && !q.author.trim();

export const sampleKey = (recipe: Recipe) => {
  return JSON.stringify([recipe.data ?? {}, readOptions(recipe)]);
};

export function readRecipe(text: string) {
  const { value, mistake, lines } = readJson(text);
  if (mistake) return { recipe: null, mistake, lines, problems: [] };

  return { ...checkRecipe(value), lines, mistake: undefined };
}

const LARGEST_SAMPLE = 18_000;

const shorten = (value: unknown, most: number): unknown => {
  if (Array.isArray(value)) return value.slice(0, most).map((entry) => shorten(entry, most));
  if (typeof value !== 'object' || value === null) return value;

  return Object.fromEntries(
    Object.entries(value).map(([name, entry]) => [name, shorten(entry, most)]),
  );
};

export function trimSample<Sample>(sample: Sample): Sample {
  for (const most of [200, 60, 25, 12, 6, 3]) {
    const small = shorten(sample, most) as Sample;
    if (JSON.stringify(small).length <= LARGEST_SAMPLE) return small;
  }

  return shorten(sample, 1) as Sample;
}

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
  if (draft.type === 'widget') {
    const { icon, colour, items, recipe: text, sample, sampleFor } = draft.widget;
    const { recipe } = readRecipe(text);
    const saved = recipe?.data && sampleFor === sampleKey(recipe) ? sample : null;

    return {
      $schema: '../../schema/widget.json',
      ...pack,
      icon,
      colour,
      ...(items ? { items } : { recipe: recipe ?? undefined, ...(saved && { sample: saved }) }),
    };
  }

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
    pack.setup = draft.setup ?? undefined;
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

  const inline = Array.isArray(value) && value.every((v) => typeof v !== 'object' || v === null);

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

export type Issue = {
  level: 'error' | 'warning';
  path: string;
  line?: number;
  message: string;
};

const isHttpUrl = (url: string) => {
  try {
    return /^https?:$/.test(new URL(url).protocol);
  } catch {
    return false;
  }
};

const under = (path: string) =>
  path ? (path.startsWith('[') ? `recipe${path}` : `recipe.${path}`) : 'recipe';

function checkWidgetDraft(draft: Draft): Issue[] {
  const { items, recipe: text, sample, sampleFor } = draft.widget;

  if (items) {
    const { problems } = checkWidgetItem({ ...buildPack(draft), $schema: undefined });

    return problems
      .filter(({ path }) => path.startsWith('items'))
      .map(({ message }) => ({ level: 'error', path: 'items', message }));
  }

  const { recipe, mistake, problems, lines } = readRecipe(text);
  if (mistake) return [{ level: 'error', path: 'recipe', ...mistake }];

  const issues: Issue[] = problems.map(({ level, path, message }) => ({
    level: level === 'warning' ? 'error' : level,
    path: under(path),
    message,
    line: lineOf(lines, path),
  }));

  if (!recipe) return issues;

  const missing = buildRequests(recipe, { now: Date.now() }).filter((one) => 'missing' in one);

  missing.forEach(({ name }) => {
    issues.push({
      level: 'error',
      path: under(`data.${name}`),
      message: 'Give each option in this address a default, so the widget works straight away.',
      line: lineOf(lines, `data.${name}`),
    });
  });

  if (recipe.data && !missing.length && (!sample || sampleFor !== sampleKey(recipe))) {
    issues.push({
      level: 'error',
      path: 'sample',
      message: 'Press Show live data once, so the marketplace has an example to show.',
    });
  }

  return issues;
}

export function checkPack(draft: Draft): Issue[] {
  const issues: Issue[] = [];

  const error = (path: string, message: string) => issues.push({ level: 'error', path, message });
  const warn = (path: string, message: string) => issues.push({ level: 'warning', path, message });

  const name = draft.name.trim();
  const description = draft.description.trim();
  const author = draft.author.trim();
  const version = draft.version.trim();
  const iconUrl = draft.icon_url.trim();
  const screenshotUrl = draft.screenshot_url.trim();

  if (!name) {
    error('name', 'Give it a name.');
  }

  if (!description) {
    error('description', 'Describe what it is in a sentence or two.');
  }

  if (!author) {
    error('author', 'Add your name or handle as the author.');
  }

  if (!version) {
    error('version', 'Mue won’t sideload a pack without a version.');
  } else if (!/^\d+\.\d+\.\d+$/.test(version)) {
    warn('version', 'Use three numbers, like 1.0.0.');
  }

  if (draft.type === 'widget') {
    issues.push(...checkWidgetDraft(draft));
  } else if (draft.type === 'photos') {
    if (!iconUrl) {
      error('icon_url', 'Photo packs need an icon for their listing.');
    } else if (!isHttpUrl(iconUrl)) {
      error('icon_url', 'The icon URL has to start with https://.');
    }
  } else if (iconUrl) {
    if (!isHttpUrl(iconUrl)) {
      error('icon_url', 'The icon URL has to start with https://.');
    }
  } else {
    warn('icon_url', 'Without an icon, the listing shows your initials.');
  }

  if (screenshotUrl && !isHttpUrl(screenshotUrl)) {
    error('screenshot_url', 'The screenshot URL has to start with https://.');
  }

  if (draft.keywords.length === 0) {
    warn('keywords', 'Add a few keywords: marketplace search matches on them.');
  }

  if (draft.type === 'photos') {
    const photos = draft.photos.filter((p) => !isBlankPhoto(p));
    if (photos.length === 0) {
      error('photos', 'Add at least one photo.');
    }
    const seen = new Set<string>();

    draft.photos.forEach((p, i) => {
      if (isBlankPhoto(p)) return;
      const url = p.url.trim();

      if (!url) {
        error(`photos.${i}.url`, `Photo ${i + 1} has no image URL.`);
      } else if (!isHttpUrl(url)) {
        error(`photos.${i}.url`, `Photo ${i + 1}’s URL has to start with https://.`);
      } else if (seen.has(url)) {
        warn(`photos.${i}.url`, `Photo ${i + 1} is already in the pack.`);
      }

      seen.add(url);

      if (!p.photographer.trim()) {
        error(`photos.${i}.photographer`, `Credit the photographer of photo ${i + 1}.`);
      }

      if (!p.location.trim()) {
        error(`photos.${i}.location`, `Say where photo ${i + 1} was taken; Mue shows it.`);
      }
    });
  }

  if (draft.type === 'quotes') {
    if (draft.quotes.filter((q) => !isBlankQuote(q)).length === 0) {
      error('quotes', 'Add at least one quote.');
    }

    if (!draft.language.trim()) {
      warn('language', 'Say which language the quotes are in.');
    }

    const seen = new Set<string>();

    draft.quotes.forEach((q, i) => {
      if (isBlankQuote(q)) return;
      const text = q.quote.trim();

      if (!text) {
        error(`quotes.${i}.quote`, `Quote ${i + 1} has no text.`);
      } else if (seen.has(text.toLowerCase())) {
        warn(`quotes.${i}.quote`, `Quote ${i + 1} is already in the pack.`);
      }

      seen.add(text.toLowerCase());
      if (!q.author.trim()) {
        error(`quotes.${i}.author`, `Say who said quote ${i + 1}.`);
      }
    });
  }

  if (draft.type === 'settings') {
    if (!draft.setup) error('setup', 'Paste your share link from Mue.');
  }

  return issues;
}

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

const str = (v: unknown) => (typeof v === 'string' ? v : '');

function readWidget(file: Record<string, unknown>): WidgetDraft {
  const widget = emptyWidget();
  const { recipe } = checkRecipe(file.recipe);
  const { items } = readItems(file.items ?? []);
  const sample = file.sample as WidgetDraft['sample'] | undefined;

  return {
    ...widget,
    icon: str(file.icon) || widget.icon,
    colour: str(file.colour) || widget.colour,
    recipe: file.recipe ? `${recipeText(file.recipe)}\n` : widget.recipe,
    items: items.length ? items : null,
    ...(recipe && sample?.data && sample.now && { sample, sampleFor: sampleKey(recipe) }),
  };
}

export function readFile(json: unknown): Draft | null {
  if (!json || typeof json !== 'object' || Array.isArray(json)) return null;
  const file = json as Record<string, unknown>;
  const type = file.type;

  if (type === 'photos' || type === 'quotes' || type === 'settings' || type === 'widget') {
    const draft = emptyDraft(type);
    const isSetup = typeof file.setup === 'object' && file.setup !== null;
    if (type === 'settings' && !isSetup) return null;

    return {
      ...draft,
      name: str(file.name),
      description: str(file.description),
      author: str(file.author),
      version: str(file.version) || draft.version,
      icon_url: str(file.icon_url),
      screenshot_url: str(file.screenshot_url),
      keywords: Array.isArray(file.keywords)
        ? file.keywords.filter((k) => typeof k === 'string')
        : [],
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
      setup: isSetup ? readSetup(file.setup).setup : null,
      widget: type === 'widget' ? readWidget(file) : draft.widget,
    };
  }

  return null;
}

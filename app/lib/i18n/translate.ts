import english from '@/messages/en-GB.json';

import { DEFAULT_LOCALE } from './locales';

export type Values = Record<string, string | number>;

type Leaves<Tree> = {
  [Key in keyof Tree & string]: Tree[Key] extends string ? Key : `${Key}.${Leaves<Tree[Key]>}`;
}[keyof Tree & string];

type Counted<Key> = Key extends `${infer Name}_other` ? Name : never;

export type KeysOf<Tree> = Leaves<Tree> | Counted<Leaves<Tree>>;

export type MessageKey = KeysOf<typeof english>;

const PLACEHOLDER = /(\{\w+\})/;

export function lookup(tree: unknown, key: string) {
  const found = key
    .split('.')
    .reduce<unknown>(
      (branch, part) =>
        typeof branch === 'object' && branch !== null && Object.hasOwn(branch, part)
          ? (branch as Record<string, unknown>)[part]
          : undefined,
      tree,
    );

  return typeof found === 'string' && found.trim() ? found : undefined;
}

function pluralOf(language: string, count: number) {
  try {
    return new Intl.PluralRules(language).select(count);
  } catch {
    return 'other';
  }
}

function formIn(tree: unknown, language: string, key: string, count?: number) {
  if (count === undefined) {
    return lookup(tree, key);
  }

  return (
    lookup(tree, `${key}_${pluralOf(language, count)}`) ??
    lookup(tree, `${key}_other`) ??
    lookup(tree, key)
  );
}

export function formOf(
  own: { language: string; tree: unknown } | null,
  fallback: unknown,
  key: string,
  count?: string | number,
) {
  const counted = typeof count === 'number' ? count : undefined;

  return (
    (own && formIn(own.tree, own.language, key, counted)) ??
    formIn(fallback, DEFAULT_LOCALE, key, counted) ??
    key
  );
}

export const partsOf = (text: string) => text.split(PLACEHOLDER).filter(Boolean);

export const fill = (text: string, values: Values) =>
  partsOf(text)
    .map((part) => values[part.slice(1, -1)] ?? part)
    .join('');

export function translator(locale: string, messages?: unknown) {
  const own = messages ? { language: locale, tree: messages } : null;

  const t = (key: MessageKey, values: Values = {}) =>
    fill(formOf(own, english, key, values.count), values);

  return Object.assign(t, { locale });
}

export const inEnglish = translator(DEFAULT_LOCALE);

export function listed(t: { locale: string }, items: string[]) {
  return new Intl.ListFormat(t.locale).format(items);
}

export type Translate = ReturnType<typeof translator>;

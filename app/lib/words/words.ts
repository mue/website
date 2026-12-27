import { ENGLISH, type WordKey } from './english';

export type Words = { language: string; words: unknown };
export type Values = Record<string, string | number>;

const PLACEHOLDER = /(\{\w+\})/;

function translated({ words }: Words, key: string) {
  const found = key
    .split('.')
    .reduce<unknown>(
      (tree, part) =>
        typeof tree === 'object' && tree !== null && Object.hasOwn(tree, part)
          ? (tree as Record<string, unknown>)[part]
          : undefined,
      words,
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

export function formFor(words: Words | null, key: WordKey, count?: string | number): string {
  const english: Record<string, string> = ENGLISH;

  if (typeof count !== 'number') {
    return (words && translated(words, key)) ?? english[key] ?? key;
  }

  const own =
    words &&
    (translated(words, `${key}_${pluralOf(words.language, count)}`) ??
      translated(words, `${key}_other`));

  return own ?? english[`${key}_${pluralOf('en-GB', count)}`] ?? english[key] ?? key;
}

export const partsOf = (text: string) => text.split(PLACEHOLDER).filter(Boolean);

export function say(words: Words | null, key: WordKey, values: Values = {}) {
  return partsOf(formFor(words, key, values.count))
    .map((part) => values[part.slice(1, -1)] ?? part)
    .join('');
}

export function nameOf(words: Words | null, { type, name, display_name }: Named) {
  const own = ['widget', 'widgets'].includes(type ?? '') && words;

  return (own && translated(own, `names.${name}`)) || display_name;
}

type Named = { type?: string; name: string; display_name: string };

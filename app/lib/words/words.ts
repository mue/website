import english from '@/app/lib/i18n/english';

import { fill, formOf, lookup, type KeysOf, type Values } from '@/app/lib/i18n/translate';

export type { Values };
export { partsOf } from '@/app/lib/i18n/translate';

export type Words = { language: string; words: unknown };
export type WordKey = KeysOf<typeof english.marketplace>;

export function formFor(words: Words | null, key: WordKey, count?: string | number): string {
  const own = words && { language: words.language, tree: words.words };

  return formOf(own, english.marketplace, key, count);
}

export function say(words: Words | null, key: WordKey, values: Values = {}) {
  return fill(formFor(words, key, values.count), values);
}

export function nameOf(words: Words | null, { type, name, display_name }: Named) {
  const own = ['widget', 'widgets'].includes(type ?? '') && words;

  return (own && lookup(own.words, `names.${name}`)) || display_name;
}

type Named = { type?: string; name: string; display_name: string };

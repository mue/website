import { useEmbed } from '@/app/lib/embed-context';

import { getMarketplaceTypeLabel, getMarketplaceTypeNoun } from '@/app/lib/marketplace';

import { ENGLISH, type WordKey } from './english';
import { nameOf, say, type Values } from './words';

const isKey = (key: string): key is WordKey => Object.hasOwn(ENGLISH, key);

const FOLDERS: Record<string, string> = {
  photos: 'photo_packs',
  quotes: 'quote_packs',
  settings: 'preset_settings',
  widget: 'widgets',
};

const COUNTED: Record<string, WordKey> = {
  photo_packs: 'discover.counts.photos',
  quote_packs: 'discover.counts.quotes',
};

type Counted = { type: string; item_count?: number; api_enabled?: boolean };

export function useWords() {
  const { words } = useEmbed();

  const kind = (group: 'types' | 'categories', type: string, english: string) => {
    const key = `${group}.${FOLDERS[type] ?? type}`;

    return isKey(key) ? say(words, key) : english;
  };

  return {
    language: words?.language,
    say: (key: WordKey, values?: Values) => say(words, key, values),
    typeOf: (type: string) => kind('types', type, getMarketplaceTypeNoun(type)),
    categoryOf: (type: string) => kind('categories', type, getMarketplaceTypeLabel(type)),
    contentsOf: ({ type, item_count: count = 0, api_enabled: live }: Counted) => {
      const key = COUNTED[FOLDERS[type] ?? type];

      return key && !live ? say(words, key, { count }) : '';
    },
    nameOf: (item: Parameters<typeof nameOf>[1]) => nameOf(words, item),
  };
}

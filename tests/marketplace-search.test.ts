/// <reference types="bun" />
import { describe, expect, test } from 'bun:test';

import {
  search,
  type Searchable,
} from '@/app/[locale]/(marketplace)/marketplace/_components/explorer/search';

function item(name: string, rest: Partial<Searchable> = {}): Searchable {
  const display_name = name.replace(/_/g, ' ');
  return { type: 'photo_packs', name, display_name, in_collections: [], ...rest };
}

const items = [
  item('golden_hour', {
    type: 'preset_settings',
    search_text: 'from deep purple to sunset orange',
  }),
  item('sunsets', { keywords: ['sunset', 'sky'] }),
  item('stoic_quotes', { type: 'quote_packs', author: 'David Ralph' }),
];

const names = (query: string) => search(items, query)?.items.map(({ name }) => name);

describe('marketplace search', () => {
  test('matches each word, wherever it is', () => {
    expect(names('david stoic')).toEqual(['stoic_quotes']);
    expect(names('sunset photo pack ')).toEqual(['sunsets']);
    expect(names('wallpapers')).toEqual(['sunsets']);
  });

  test('reads descriptions, and puts names and keywords first', () => {
    expect(names('sunset')).toEqual(['sunsets', 'golden_hour']);
  });

  test('says how it read a misspelling', () => {
    expect(search(items, 'stioc')?.corrected).toBe('stoic');
    expect(search(items, 'stoic')?.corrected).toBeNull();
  });

  test('asks for nothing when there are no words', () => {
    expect(search(items, ' packs ')).toBeNull();
  });
});

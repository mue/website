import { describe, expect, test } from 'bun:test';
import { readdirSync, readFileSync } from 'node:fs';

import english from '../app/lib/i18n/english';
import { localizedPath, plainPath } from '../app/lib/i18n/locales';
import { fill, formOf, translator } from '../app/lib/i18n/translate';

const LOCALES = ['en-GB', 'de-DE'];

describe('addresses', () => {
  test('English keeps the addresses it has', () => {
    expect(localizedPath('/about', 'en-GB', LOCALES)).toBe('/about');
  });

  test('other languages get a prefix', () => {
    expect(localizedPath('/', 'de-DE', LOCALES)).toBe('/de-DE');
    expect(localizedPath('/?embed=true', 'de-DE', LOCALES)).toBe('/de-DE?embed=true');
    expect(localizedPath('/marketplace?type=widgets', 'de-DE', LOCALES)).toBe(
      '/de-DE/marketplace?type=widgets',
    );
    expect(localizedPath('/de-DE/about', 'de-DE', LOCALES)).toBe('/de-DE/about');
  });

  test('English-only pages, files and other sites stay as they are', () => {
    const paths = [
      '/docs',
      '/docs/faq',
      '/blog/tag/release',
      '/privacy',
      '/license',
      '/dmca',
      '/llms.txt',
      '/branding/mue-logo.svg',
      'https://muetab.com/about',
      '#browsers',
    ];

    for (const path of paths) {
      expect(localizedPath(path, 'de-DE', LOCALES)).toBe(path);
    }
  });

  test('the prefix can be taken off again', () => {
    expect(plainPath('/de-DE/about', LOCALES)).toBe('/about');
    expect(plainPath('/en-GB', LOCALES)).toBe('/');
    expect(plainPath('/about', LOCALES)).toBe('/about');
  });
});

describe('messages', () => {
  test('fills placeholders and picks the plural', () => {
    const t = translator('en-GB');

    expect(t('setup.more', { count: 3 })).toBe('3 more');
    expect(t('market.explorer.items', { count: 1 })).toBe('1 item');
    expect(t('market.explorer.items', { count: 2 })).toBe('2 items');
  });

  test('a missing or empty translation is English', () => {
    const t = translator('de-DE', { nav: { about: 'Über', blog: '' } });

    expect(t('nav.about')).toBe('Über');
    expect(t('nav.blog')).toBe('Blog');
    expect(t('nav.contact')).toBe('Contact');
  });

  test('plurals follow the language', () => {
    const own = {
      language: 'pl',
      tree: { files_few: '{count} pliki', files_many: '{count} plików' },
    };

    expect(fill(formOf(own, {}, 'files', 3), { count: 3 })).toBe('3 pliki');
    expect(fill(formOf(own, {}, 'files', 5), { count: 5 })).toBe('5 plików');
  });
});

const placeholders = (text: string) => [...text.matchAll(/\{\w+\}/g)].map(String).sort();

function strings(tree: object, at = ''): Array<[string, string]> {
  return Object.entries(tree).flatMap(([key, value]) =>
    typeof value === 'string' ? [[at + key, value]] : strings(value, `${at}${key}.`),
  );
}

test('no translation has a placeholder English doesn’t', () => {
  const known = new Map(strings(english));
  const base = (key: string) => key.replace(/_(zero|one|two|few|many|other)$/, '');

  const files = ['messages', 'messages-from-mue'].flatMap((folder) =>
    readdirSync(folder)
      .filter((name) => name !== 'en-GB.json')
      .map((name) => `${folder}/${name}`),
  );

  for (const file of files) {
    const translated = JSON.parse(readFileSync(file, 'utf8'));

    for (const [key, text] of strings(translated)) {
      const source =
        known.get(key) ?? known.get(`${base(key)}_other`) ?? known.get(base(key)) ?? '';

      for (const placeholder of placeholders(text)) {
        expect(placeholders(source), `${file} ${key}`).toContain(placeholder);
      }
    }
  }
});

import 'server-only';

import type { Metadata } from 'next';

import { DEFAULT_LOCALE, htmlLang, LOCALES, localizedPath } from './locales';
import { getI18n } from './server';
import type { Translate } from './translate';

export const ogLocale = (locale: string) => locale.replace('-', '_');

export function alternatesFor(path: string, locale: string) {
  const languages =
    LOCALES.length > 1
      ? Object.fromEntries([
          ...LOCALES.map((other) => [htmlLang(other), localizedPath(path, other)]),
          ['x-default', path],
        ])
      : undefined;

  return { canonical: localizedPath(path, locale), ...(languages && { languages }) };
}

type Built = (t: Translate, locale: string) => Metadata;

export async function localizedMetadata(path: string, build: Built): Promise<Metadata> {
  const { locale, t } = await getI18n();
  const { alternates, openGraph, ...metadata } = build(t, locale);

  const own = locale !== DEFAULT_LOCALE;

  return {
    ...metadata,
    alternates: {
      ...(!own && alternates),
      ...alternatesFor(path, locale),
    },
    ...(openGraph && {
      openGraph: {
        ...openGraph,
        ...(own && { locale: ogLocale(locale), url: localizedPath(path, locale) }),
      },
    }),
  };
}

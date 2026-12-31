import 'server-only';

import type { Metadata } from 'next';

import { alternatesFor, DEFAULT_LOCALE, localizedPath } from './locales';
import { getI18n } from './server';
import type { Translate } from './translate';

export const ogLocale = (locale: string) => locale.replace('-', '_');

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

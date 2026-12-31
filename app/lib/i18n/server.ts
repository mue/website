import 'server-only';

import { locale as rootLocale } from 'next/root-params';

import { loadTranslation } from './load';
import { DEFAULT_LOCALE, isLocale, localizedPath } from './locales';
import { translator } from './translate';

export async function loadMessages(locale: string): Promise<Record<string, unknown> | undefined> {
  if (locale === DEFAULT_LOCALE || !isLocale(locale)) {
    return undefined;
  }

  return loadTranslation(locale);
}

export async function getI18n() {
  const wanted = String(await rootLocale());
  const locale = isLocale(wanted) ? wanted : DEFAULT_LOCALE;
  const messages = await loadMessages(locale);

  return {
    locale,
    messages,
    t: translator(locale, messages),
    href: (path: string) => localizedPath(path, locale),
  };
}

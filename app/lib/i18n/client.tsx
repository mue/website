'use client';

import { createContext, Fragment, useContext, useMemo, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';

import english from '@/messages/en-GB.json';

import { DEFAULT_LOCALE, localizedPath, plainPath } from './locales';
import { formOf, partsOf, translator, type MessageKey } from './translate';

type Language = { locale: string; messages?: Record<string, unknown> };

const LanguageContext = createContext<Language>({ locale: DEFAULT_LOCALE });

export function I18nProvider({ locale, messages, children }: Language & { children: ReactNode }) {
  const value = useMemo(() => ({ locale, messages }), [locale, messages]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useI18n() {
  const { locale, messages } = useContext(LanguageContext);

  return useMemo(
    () => ({
      locale,
      messages,
      t: translator(locale, messages),
      href: (path: string) => localizedPath(path, locale),
    }),
    [locale, messages],
  );
}

export const usePlainPathname = () => plainPath(usePathname());

export function T({ id, values = {} }: { id: MessageKey; values?: Record<string, ReactNode> }) {
  const { locale, messages } = useContext(LanguageContext);

  const own = messages ? { language: locale, tree: messages } : null;
  const count = typeof values.count === 'number' ? values.count : undefined;

  return partsOf(formOf(own, english, id, count)).map((part, index) => (
    <Fragment key={index}>{values[part.slice(1, -1)] ?? part}</Fragment>
  ));
}

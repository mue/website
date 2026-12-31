'use client';

import { Languages } from 'lucide-react';

import { useI18n, usePlainPathname } from '@/app/lib/i18n/client';
import {
  DEFAULT_LOCALE,
  htmlLang,
  LOCALES,
  localizedPath,
  nameOfLocale,
} from '@/app/lib/i18n/locales';

export function LanguagePicker() {
  const { locale, t } = useI18n();
  const pathname = usePlainPathname();

  if (LOCALES.length < 2) {
    return null;
  }

  const open = (next: string) => {
    const here = `${pathname}${window.location.search}`;
    const there = localizedPath(here, next);

    // Docs, the blog and the legal pages have no other language, so go to its home page
    const path = there === here && next !== DEFAULT_LOCALE ? `/${next}` : there;

    // A new document, so <html> gets the language and direction
    window.location.assign(`${path}${window.location.hash}`);
  };

  return (
    <label
      data-js-only
      className="flex h-9 items-center gap-2 rounded-lg bg-card ps-3 pe-2 text-muted-foreground shadow-[0_0_0_1px_var(--border)]"
    >
      <Languages className="h-4 w-4" aria-hidden="true" />
      <span className="sr-only">{t('footer.language')}</span>
      <select
        value={locale}
        onChange={({ target }) => open(target.value)}
        className="cursor-pointer bg-transparent text-sm text-foreground"
      >
        {LOCALES.map((other) => (
          <option key={other} value={other} lang={htmlLang(other)} className="bg-card">
            {nameOfLocale(other)}
          </option>
        ))}
      </select>
    </label>
  );
}

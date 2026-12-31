'use client';

import { Select } from '@mue/ui/select';

import { useI18n, usePlainPathname } from '@/app/lib/i18n/client';
import { DEFAULT_LOCALE, LOCALES, localizedPath, nameOfLocale } from '@/app/lib/i18n/locales';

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
    <div data-js-only>
      <Select
        label={t('footer.language')}
        value={locale}
        onChange={open}
        options={LOCALES.map((value) => ({ value, label: nameOfLocale(value) }))}
        // Looks like the buttons beside it, and is only as wide as the language's name
        className="w-auto bg-card ring-border hover:bg-secondary"
      />
    </div>
  );
}

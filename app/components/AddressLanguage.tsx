'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';

import { DEFAULT_LOCALE, directionOf, isLocale } from '@/app/lib/i18n/locales';
import { I18nProvider } from '@/app/lib/i18n/client';
import { translator } from '@/app/lib/i18n/translate';

type Loaded = { locale: string; messages?: Record<string, unknown> };

// One 404 is built for every address, so it finds its language in the address afterwards
export function AddressLanguage({ children, ...english }: Loaded & { children: ReactNode }) {
  const prefix = usePathname().split('/')[1] ?? '';
  const [loaded, setLoaded] = useState<Loaded>(english);

  useEffect(() => {
    if (prefix === DEFAULT_LOCALE || !isLocale(prefix)) {
      return;
    }

    import(`@/messages/${prefix}.json`).then(({ default: messages }) => {
      document.documentElement.lang = prefix;
      document.documentElement.dir = directionOf(prefix);
      document.title = translator(prefix, messages)('errors.not_found.meta_title');
      setLoaded({ locale: prefix, messages });
    });
  }, [prefix]);

  return <I18nProvider {...loaded}>{children}</I18nProvider>;
}

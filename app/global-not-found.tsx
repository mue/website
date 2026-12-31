import type { Metadata } from 'next';

import { Document } from '@/app/components/Document';
import { NotFoundPage } from '@/app/components/NotFoundPage';
import { OG_DEFAULTS, SITE_URL } from '@/app/lib/constants/site';
import { DEFAULT_LOCALE } from '@/app/lib/i18n/locales';
import { translator } from '@/app/lib/i18n/translate';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: translator(DEFAULT_LOCALE)('errors.not_found.meta_title'),
  openGraph: OG_DEFAULTS,
};

export default function GlobalNotFound() {
  return (
    <Document locale={DEFAULT_LOCALE} followAddress>
      <NotFoundPage />
    </Document>
  );
}

import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';

import { Document } from '@/app/components/Document';
import { OG_DEFAULTS, SITE_URL, TWITTER_DEFAULTS } from '@/app/lib/constants/site';
import { isLocale, LOCALES } from '@/app/lib/i18n/locales';
import { getI18n } from '@/app/lib/i18n/server';
import { ogLocale } from '@/app/lib/i18n/metadata';

export const generateStaticParams = () => LOCALES.map((locale) => ({ locale }));

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();

  return {
    metadataBase: new URL(SITE_URL),
    title: t('site.title'),
    description: t('site.description'),
    openGraph: { ...OG_DEFAULTS, locale: ogLocale(locale) },
    twitter: TWITTER_DEFAULTS,
    alternates: {
      types: {
        'application/rss+xml': [{ url: '/blog/feed.xml', title: 'Mue Blog' }],
      },
    },
  };
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ff5c25',
};

export default async function RootLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const { messages } = await getI18n();

  return (
    <Document locale={locale} messages={messages}>
      {children}
    </Document>
  );
}

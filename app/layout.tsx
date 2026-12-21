import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Lexend_Deca } from 'next/font/google';

import { ThemeProvider } from '@/app/components/ThemeProvider';
import { EmbedProvider, EmbedLayoutWrapper } from '@/app/lib/embed-context';
import { OrganizationJsonLd, WebSiteJsonLd } from '@/app/components/JsonLd';
import { OG_DEFAULTS, SITE_URL, TWITTER_DEFAULTS } from '@/app/lib/constants/site';

import './globals.css';

const lexendDeca = Lexend_Deca({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-lexend-deca',
});

const HEAD_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('theme');var d=(t==='light'||t==='dark')?t:(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.classList.toggle('dark',d==='dark')}catch(e){}try{if(new URLSearchParams(location.search).get('embed')==='true')document.documentElement.classList.add('embed')}catch(e){}})();`;

const TITLE = 'Mue - Modifiable. User-centric. Experience.';
const DESCRIPTION =
  'A fast, open and free-to-use browser extension that gives a new, fresh and customisable tab page to modern browsers.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: OG_DEFAULTS,
  twitter: TWITTER_DEFAULTS,
  alternates: {
    types: {
      'application/rss+xml': [{ url: '/blog/feed.xml', title: 'Mue Blog' }],
    },
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ff5c25',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={lexendDeca.variable}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script id="head-init" dangerouslySetInnerHTML={{ __html: HEAD_INIT_SCRIPT }} />
        <OrganizationJsonLd />
        <WebSiteJsonLd />
      </head>

      <body className="antialiased">
        <noscript>
          <style>
            {'[data-js-fade]{opacity:1!important}[data-js-only]{display:none!important}'}
          </style>
        </noscript>
        <div className="browser-unsupported" role="alert">
          <div className="browser-unsupported__box">
            <p className="browser-unsupported__title">Your browser is not supported</p>
            <p>
              This site needs a modern browser. Please update to the latest version of Chrome, Edge,
              Firefox or Safari to continue.
            </p>
          </div>
        </div>

        <ThemeProvider>
          <EmbedProvider>
            <EmbedLayoutWrapper>{children}</EmbedLayoutWrapper>
          </EmbedProvider>
        </ThemeProvider>

        <script
          defer
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token":"9afb1f4a6f99424590b9f96620879e2a"}'
        />
      </body>
    </html>
  );
}

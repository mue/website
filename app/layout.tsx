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

// Counts visits, except on the share page: its address holds what somebody shared.
const ANALYTICS_SCRIPT = `if(location.pathname.replace(/\\/$/,'')!=='/share'){var s=document.createElement('script');s.defer=true;s.src='https://static.cloudflareinsights.com/beacon.min.js';s.setAttribute('data-cf-beacon','{"token":"9afb1f4a6f99424590b9f96620879e2a"}');document.body.appendChild(s)}`;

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
            <div className="browser-unsupported__logo" />
            <p className="browser-unsupported__title">Mue for older browsers</p>
            <p>
              This site needs a newer browser, but Mue Legacy is made for yours. It has a photo, a
              clock, a quote and the weather, with nothing to install.
            </p>
            <a className="browser-unsupported__button" href="https://legacy.muetab.com">
              Open Mue Legacy
            </a>
            <p>To keep it, set legacy.muetab.com as your homepage.</p>
            <p className="browser-unsupported__note">
              Want the full extension? Update to the latest Chrome, Edge or Firefox. Photo by Andy
              Vu.
            </p>
          </div>
        </div>

        <ThemeProvider>
          <EmbedProvider>
            <EmbedLayoutWrapper>{children}</EmbedLayoutWrapper>
          </EmbedProvider>
        </ThemeProvider>

        <script id="analytics" dangerouslySetInnerHTML={{ __html: ANALYTICS_SCRIPT }} />
      </body>
    </html>
  );
}

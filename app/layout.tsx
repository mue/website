import type { Metadata, Viewport } from 'next';
import { cacheLife } from 'next/cache';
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

// Design direction contract, emitted as an HTML comment so it survives the production build.
const DIRECTION_CONTRACT = `<!--
THESIS: Mue is published like a photography annual: every page is a spread built on real, credited Mue photography. Refuses the centred-headline, screenshot-in-a-card, icon-grid landing page.
OWN-WORLD: Gloss white or press-black ground; Mue orange #FF5C25 owns whole fields (cover frame, spine, back cover) with ink type on it; Archivo set wide and heavy as masthead, normal width for reading; photographer credits as plate captions; 2px ink rules open every section; small 6px trim radius.
STORY: Visitors see Mue working (a live new tab), understand it is free, open and private, see real setups, then install from their browser's row.
FIRST VIEWPORT: Orange frame around a full-bleed Mue photo; live greeting and clock centred as the masthead; cover line bottom-left with Get Started (Mue logo gradient) and Try it now; live quote bottom-right; frame band below carries plate credit, photo turn controls and widget toggles.
FORM: The Photo Annual, candidate 4 of 7; seed cc72475a.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
-->`;

// Prevents a flash of the wrong theme, and of the site chrome inside the extension, before React hydrates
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

async function getCurrentYear() {
  'use cache';
  cacheLife('days');
  return new Date().getFullYear();
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const currentYear = await getCurrentYear();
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
        {/* shown only where the CSS in globals.css finds no color-mix(), i.e. below Tailwind v4's floor */}
        <div className="browser-unsupported" role="alert">
          <div className="browser-unsupported__box">
            <p className="browser-unsupported__title">Your browser is not supported</p>
            <p>
              This site needs a modern browser. Please update to the latest version of Chrome, Edge,
              Firefox or Safari to continue.
            </p>
          </div>
        </div>
        <div hidden dangerouslySetInnerHTML={{ __html: DIRECTION_CONTRACT }} />
        <ThemeProvider>
          <EmbedProvider>
            <EmbedLayoutWrapper currentYear={currentYear}>{children}</EmbedLayoutWrapper>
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

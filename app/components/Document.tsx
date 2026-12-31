import type { ReactNode } from 'react';
import { Lexend_Deca } from 'next/font/google';

import { AddressLanguage } from '@/app/components/AddressLanguage';
import { ThemeProvider } from '@/app/components/ThemeProvider';
import { EmbedProvider, EmbedLayoutWrapper } from '@/app/lib/embed-context';
import { OrganizationJsonLd, WebSiteJsonLd } from '@/app/components/JsonLd';
import { directionOf, htmlLang } from '@/app/lib/i18n/locales';
import { I18nProvider, T } from '@/app/lib/i18n/client';

import '@/app/globals.css';

const lexendDeca = Lexend_Deca({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-lexend-deca',
});

const HEAD_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('theme');var d=(t==='light'||t==='dark')?t:(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.classList.toggle('dark',d==='dark')}catch(e){}try{if(new URLSearchParams(location.search).get('embed')==='true')document.documentElement.classList.add('embed')}catch(e){}})();`;
const ANALYTICS_SCRIPT = `if(!/^(\\/[\\w-]+)?\\/share\\/?$/.test(location.pathname)){var s=document.createElement('script');s.defer=true;s.src='https://static.cloudflareinsights.com/beacon.min.js';s.setAttribute('data-cf-beacon','{"token":"9afb1f4a6f99424590b9f96620879e2a"}');document.body.appendChild(s)}`;

type DocumentProps = {
  locale: string;
  messages?: Record<string, unknown>;
  followAddress?: boolean;
  children: ReactNode;
};

export function Document({ locale, messages, followAddress, children }: DocumentProps) {
  const Language = followAddress ? AddressLanguage : I18nProvider;

  return (
    <html
      lang={htmlLang(locale)}
      dir={directionOf(locale)}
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
        <Language locale={locale} messages={messages}>
          <noscript>
            <style>
              {'[data-js-fade]{opacity:1!important}[data-js-only]{display:none!important}'}
            </style>
          </noscript>
          <div className="browser-unsupported" role="alert">
            <div className="browser-unsupported__box">
              <div className="browser-unsupported__logo" />
              <p className="browser-unsupported__title">
                <T id="old_browser.title" />
              </p>
              <p>
                <T id="old_browser.description" />
              </p>
              <a className="browser-unsupported__button" href="https://legacy.muetab.com">
                <T id="old_browser.open" />
              </a>
              <p>
                <T id="old_browser.homepage" />
              </p>
              <p className="browser-unsupported__note">
                <T id="old_browser.note" />
              </p>
            </div>
          </div>

          <ThemeProvider>
            <EmbedProvider>
              <EmbedLayoutWrapper>{children}</EmbedLayoutWrapper>
            </EmbedProvider>
          </ThemeProvider>
        </Language>

        <script id="analytics" dangerouslySetInnerHTML={{ __html: ANALYTICS_SCRIPT }} />
      </body>
    </html>
  );
}

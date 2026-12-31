'use client';

import {
  createContext,
  Suspense,
  useContext,
  useEffect,
  useState,
  useRef,
  type ReactNode,
} from 'react';
import type { Route } from 'next';
import { useRouter, useSearchParams } from 'next/navigation';
import { usePlainPathname } from '@/app/lib/i18n/client';
import { showFont, type EmbedFont } from '@/app/lib/embed-font';
import { embedUrl, type EmbedSearch } from '@/app/lib/embed';
import type { Words } from '@/app/lib/words/words';
import { ScrollToTop } from '@/app/components/ScrollToTop';
import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';

type EmbedContextType = {
  isEmbed: boolean;
  isPreview: boolean;
  sendMessage: (type: string, payload: unknown) => void;
  config: EmbedConfig;
  library: Set<string> | null;
  words: Words | null;
  buildEmbedUrl: (path: string) => string;
};

type EmbedConfig = {
  palette?: { background: string; accent: string; text: string } | null;
  colours?: Record<string, unknown> | null;
  font?: EmbedFont | null;
  theme?: 'light' | 'dark' | 'system';
  filters?: { type?: string; collection?: string };
  viewMode?: 'grid' | 'list';
};

const THEME_VARIABLES = [
  '--brand',
  '--brand-ink',
  '--primary',
  '--primary-foreground',
  '--ring',
  '--background',
  '--foreground',
  '--card',
  '--card-foreground',
  '--popover',
  '--popover-foreground',
  '--secondary',
  '--secondary-foreground',
  '--muted',
  '--muted-foreground',
  '--accent',
  '--accent-foreground',
  '--border',
  '--input',
  '--destructive',
  '--destructive-foreground',
];
const PLAIN_COLOUR = /^(#[\da-f]{6}|rgb\(\d{1,3} \d{1,3} \d{1,3}\))$/i;

function showTheme(colours: EmbedConfig['colours']) {
  for (const name of THEME_VARIABLES) {
    const value = colours?.[name];

    if (typeof value === 'string' && PLAIN_COLOUR.test(value)) {
      document.documentElement.style.setProperty(name, value);
    } else {
      document.documentElement.style.removeProperty(name);
    }
  }
}

const EmbedContext = createContext<EmbedContextType | undefined>(undefined);

function SearchParamsSync({ onChange }: { onChange: (search: string) => void }) {
  const searchParams = useSearchParams();
  useEffect(() => onChange(searchParams.toString()), [searchParams, onChange]);

  return null;
}

export function EmbedProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePlainPathname();

  const [search, setSearch] = useState('');
  const searchParams = new URLSearchParams(search);

  const isEmbed = searchParams.get('embed') === 'true';
  const isPreview = searchParams.get('preview') === 'true';

  const themeParam = searchParams.get('theme') as 'light' | 'dark' | 'system' | null;
  const [config, setConfig] = useState<EmbedConfig>({});
  const [library, setLibrary] = useState<Set<string> | null>(null);
  const [words, setWords] = useState<Words | null>(null);
  const previousPathRef = useRef(pathname);

  const buildEmbedUrl = (path: string) => {
    return embedUrl(path, Object.fromEntries(searchParams) as EmbedSearch);
  };

  const sendMessage = (type: string, payload: unknown) => {
    if (isEmbed && typeof window !== 'undefined') {
      window.parent.postMessage({ type, payload }, '*');
    }
  };

  useEffect(() => {
    if (isEmbed && themeParam) {
      window.dispatchEvent(
        new CustomEvent('embed-theme-change', { detail: { theme: themeParam } }),
      );
    }
  }, [isEmbed, themeParam]);

  useEffect(() => {
    if (isEmbed) window.parent.postMessage({ type: 'marketplace:ready', payload: null }, '*');
  }, [isEmbed]);

  useEffect(() => {
    if (!isEmbed) return;
    const handleMessage = (event: MessageEvent) => {
      const { type, payload } = event.data;

      if (type === 'marketplace:config') {
        setConfig(payload);
        showTheme(payload.colours);
        showFont(payload.font);
        if (payload.theme) {
          window.dispatchEvent(
            new CustomEvent('embed-theme-change', { detail: { theme: payload.theme } }),
          );
        }
      } else if (type === 'marketplace:library' && Array.isArray(payload?.installed)) {
        setLibrary(new Set(payload.installed));
      } else if (type === 'marketplace:words' && typeof payload?.language === 'string') {
        setWords(payload);
      } else if (type === 'marketplace:navigate' && payload?.path) {
        const current = Object.fromEntries(new URLSearchParams(search)) as EmbedSearch;
        router.push(embedUrl(payload.path, current) as Route);
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [isEmbed, router, search]);

  useEffect(() => {
    if (isEmbed && pathname !== previousPathRef.current) {
      const searchStr = search;
      sendMessage('marketplace:navigation', {
        path: pathname,
        fullPath: searchStr ? `${pathname}?${searchStr}` : pathname,
        search: searchStr,
      });
      previousPathRef.current = pathname;
    }
  }, [pathname, search, isEmbed]);

  return (
    <EmbedContext.Provider
      value={{ isEmbed, isPreview, sendMessage, config, library, words, buildEmbedUrl }}
    >
      <Suspense fallback={null}>
        <SearchParamsSync onChange={setSearch} />
      </Suspense>
      {children}
    </EmbedContext.Provider>
  );
}

export function useEmbed() {
  const ctx = useContext(EmbedContext);
  if (!ctx) throw new Error('useEmbed must be used within EmbedProvider');
  return ctx;
}

export function EmbedLayoutWrapper({ children }: { children: ReactNode }) {
  const { isEmbed } = useEmbed();
  return (
    <>
      {!isEmbed && <ScrollToTop />}
      <div className="flex min-h-screen flex-col">
        {!isEmbed && (
          <header
            data-site-chrome
            style={{ viewTransitionName: 'site-header' }}
            className="sticky top-0 z-50 border-b border-border bg-background/95 supports-[backdrop-filter]:bg-background/85 supports-[backdrop-filter]:backdrop-blur-lg"
          >
            <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
              <Navbar />
            </div>
          </header>
        )}

        <main className="flex-1">{children}</main>

        {!isEmbed && (
          <div data-site-chrome className="contents">
            <Footer />
          </div>
        )}
      </div>
    </>
  );
}

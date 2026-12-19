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
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { ScrollToTop } from '@/app/components/ScrollToTop';
import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';

type EmbedContextType = {
  isEmbed: boolean;
  isPreview: boolean;
  sendMessage: (type: string, payload: unknown) => void;
  config: EmbedConfig;
  buildEmbedUrl: (path: string, hasExistingParams?: boolean) => string;
};

type EmbedConfig = {
  theme?: 'light' | 'dark' | 'system';
  filters?: { type?: string; collection?: string };
  viewMode?: 'grid' | 'list';
};

const EmbedContext = createContext<EmbedContextType | undefined>(undefined);

/**
 * Reports pathname and search params from inside its own Suspense boundary so reading them
 * never blocks prerendering of static shells under Cache Components. Until it reports (just
 * after hydration) the provider assumes a normal page; the inline script in the root layout
 * has already hidden the site chrome for `?embed=true` before first paint.
 */
function RouteSync({
  onChange,
}: {
  onChange: (state: { pathname: string; search: string }) => void;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const search = searchParams.toString();
  useEffect(() => onChange({ pathname, search }), [pathname, search, onChange]);
  return null;
}

export function EmbedProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [{ pathname, search }, setRoute] = useState({ pathname: '', search: '' });
  const searchParams = new URLSearchParams(search);

  const isEmbed = searchParams.get('embed') === 'true';
  const isPreview = searchParams.get('preview') === 'true';
  const themeParam = searchParams.get('theme') as 'light' | 'dark' | 'system' | null;
  const [config, setConfig] = useState<EmbedConfig>({});
  const previousPathRef = useRef(pathname);

  const buildEmbedUrl = (path: string, hasExistingParams = false) => {
    if (!isEmbed) return path;
    const separator = hasExistingParams ? '&' : '?';
    const params: string[] = ['embed=true'];
    if (isPreview) params.push('preview=true');
    if (themeParam) params.push(`theme=${themeParam}`);
    return `${path}${separator}${params.join('&')}`;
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
        if (payload.theme) {
          window.dispatchEvent(
            new CustomEvent('embed-theme-change', { detail: { theme: payload.theme } }),
          );
        }
      } else if (type === 'marketplace:navigate' && payload?.path) {
        const params = new URLSearchParams({ embed: 'true' });
        if (isPreview) params.set('preview', 'true');
        if (themeParam) params.set('theme', themeParam);
        router.push(`${payload.path}?${params.toString()}` as Route);
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [isEmbed, router, isPreview, themeParam]);

  useEffect(() => {
    if (isEmbed && pathname && pathname !== previousPathRef.current) {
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
    <EmbedContext.Provider value={{ isEmbed, isPreview, sendMessage, config, buildEmbedUrl }}>
      <Suspense fallback={null}>
        <RouteSync onChange={setRoute} />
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

/**
 * Site chrome around every page. The tree keeps the same shape whether or not the page is
 * embedded, so `children` never remount when `isEmbed` settles after hydration.
 * `data-site-chrome` is hidden by CSS under `html.embed` until then.
 */
export function EmbedLayoutWrapper({
  children,
  currentYear,
}: {
  children: ReactNode;
  currentYear?: number;
}) {
  const { isEmbed } = useEmbed();
  return (
    <>
      {!isEmbed && (
        <Suspense fallback={null}>
          <ScrollToTop />
        </Suspense>
      )}
      <div className="flex min-h-screen flex-col">
        {!isEmbed && (
          <header
            data-site-chrome
            style={{ viewTransitionName: 'site-header' }}
            className="sticky top-0 z-50 border-b border-border bg-background/95 supports-[backdrop-filter]:bg-background/85 supports-[backdrop-filter]:backdrop-blur-lg"
          >
            <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
              <Suspense fallback={<div className="h-16" />}>
                <Navbar />
              </Suspense>
            </div>
          </header>
        )}
        <main className="flex-1">{children}</main>
        {!isEmbed && (
          <div data-site-chrome className="contents">
            <Footer currentYear={currentYear} />
          </div>
        )}
      </div>
    </>
  );
}

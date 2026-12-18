import { useEffect, useState } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { getBrowserVersions } from '@/server/api/browser-versions';

import { AlertTriangle, ArrowRight, ArrowUpRight } from 'lucide-react';
import { FaChrome, FaEdge, FaFirefoxBrowser } from 'react-icons/fa';
import { FaGithub } from 'react-icons/fa6';
import { SiNaver } from 'react-icons/si';

import { Button } from '@/components/ui/button';
import { BrowserCard } from '@/components/download/browser-card';
import { NumberedStep } from '@/components/download/numbered-step';
import { COVER_PHOTOS } from '@/components/home/cover';
import { MuePhotoInfo } from '@/components/home/mue-widgets';
import Logo from '@/components/logo';

import { BROWSER_STORE_URLS } from '@/lib/constants/browser-links';

interface BrowserVersions {
  chrome: string | null;
  edge: string | null;
  firefox: string | null;
  whale: string | null;
}

const browsers = [
  {
    name: 'Chrome',
    Icon: FaChrome,
    store: 'Chrome Web Store',
    url: BROWSER_STORE_URLS.chrome,
    versionKey: 'chrome' as keyof BrowserVersions,
  },
  {
    name: 'Edge',
    Icon: FaEdge,
    store: 'Edge Add-ons',
    url: BROWSER_STORE_URLS.edge,
    versionKey: 'edge' as keyof BrowserVersions,
  },
  {
    name: 'Firefox',
    Icon: FaFirefoxBrowser,
    store: 'Firefox Add-ons',
    url: BROWSER_STORE_URLS.firefox,
    versionKey: 'firefox' as keyof BrowserVersions,
  },
  {
    name: 'Whale',
    Icon: SiNaver,
    store: 'Whale Store',
    url: BROWSER_STORE_URLS.whale,
    versionKey: 'whale' as keyof BrowserVersions,
  },
];

const steps = [
  {
    number: 1,
    title: 'Install the extension',
    description: "Add Mue to your browser from its official store. It's free, with no account.",
  },
  {
    number: 2,
    title: 'Open a new tab',
    description: 'Launch a new tab and Mue will guide you through the setup process.',
  },
  {
    number: 3,
    title: 'Customise your space',
    description: 'Explore settings to tailor backgrounds, widgets, and more to make the tab yours!',
  },
];

function detectBrowser(): string | null {
  if (typeof window === 'undefined') return null;
  const ua = navigator.userAgent;
  if (ua.includes('Whale/')) return 'Whale';
  if (ua.includes('Edg/')) return 'Edge';
  if (ua.includes('Firefox')) return 'Firefox';
  if (ua.includes('Chrome') || ua.includes('Chromium')) return 'Chrome';
  return null;
}

function isMobileDevice(): boolean {
  if (typeof window === 'undefined') return false;
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

export const Route = createFileRoute('/download')({
  loader: async () => {
    const versions = await getBrowserVersions().catch(() => ({
      chrome: null,
      edge: null,
      firefox: null,
      whale: null,
    }));
    return { versions };
  },
  head: () => ({
    meta: [
      { title: 'Download | Mue' },
      { name: 'description', content: 'Download Mue for Chrome, Edge, Firefox, and Whale.' },
    ],
  }),
  component: DownloadPage,
});

function DownloadPage() {
  const { versions } = Route.useLoaderData();
  const [detectedBrowser, setDetectedBrowser] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setDetectedBrowser(detectBrowser());
    setIsMobile(isMobileDevice());
  }, []);

  // Chrome until detection runs: its store also serves Brave, Opera, Vivaldi and other Chromium browsers
  const primary = browsers.find((b) => b.name === detectedBrowser) ?? browsers[0];
  const primaryVersion = versions[primary.versionKey];

  return (
    <div>
      {/* hero: one button for the visitor's browser, beside the tab they'll get */}
      <section className="border-b border-border">
        <div className="mx-auto w-full max-w-7xl px-6 pb-20 pt-16 sm:pt-24 lg:px-12">
          {isMobile && (
            <div
              role="note"
              className="mb-10 flex gap-4 rounded-xl bg-card p-5 shadow-[0_0_0_1px_var(--border)]"
            >
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-brand-ink" />
              <div>
                <p className="font-semibold">Desktop only</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Mue is a browser extension for desktop computers. Visit this page on your computer
                  to install.
                </p>
              </div>
            </div>
          )}

          <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
            <div>
              <h1 className="font-display text-balance text-[2.75rem] sm:text-6xl lg:text-[4.25rem]">
                Get Mue for {detectedBrowser ?? 'your browser'}
              </h1>
              <p className="mt-6 max-w-lg text-lg text-muted-foreground">
                A new tab with a beautiful photo, a quote and the widgets you choose. Free, open
                source and set up in under a minute.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Button variant="brand" size="lg" asChild>
                  <a href={primary.url} target="_blank" rel="noreferrer">
                    <primary.Icon className="h-5 w-5" aria-hidden="true" />
                    Add to {primary.name}
                  </a>
                </Button>
                <Link
                  to="/demo"
                  className="py-2 text-sm font-medium underline-offset-4 hover:underline"
                >
                  Try the live demo first
                </Link>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                {primary.store}
                {primaryVersion && (
                  <>
                    {' '}
                    · <span className="tabular">Version {primaryVersion}</span>
                  </>
                )}
                {' · '}
                <a
                  href="#browsers"
                  className="font-medium text-foreground underline-offset-4 hover:underline"
                >
                  Other browsers
                </a>
              </p>
            </div>

            <NewTabPreview />
          </div>
        </div>
      </section>

      {/* every store */}
      <section id="browsers" className="scroll-mt-20 py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
          <h2 className="font-display text-3xl sm:text-4xl">Available for every major browser</h2>
          <p className="mt-3 text-muted-foreground">
            Same extension, same features, from each browser's official store.
          </p>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {browsers.map((browser) => {
              const version = versions[browser.versionKey];
              return (
                <BrowserCard
                  key={browser.name}
                  name={browser.name}
                  icon={browser.Icon}
                  store={browser.store}
                  url={browser.url}
                  version={version ? `Version ${version}` : 'Latest version'}
                  isDetected={detectedBrowser === browser.name}
                />
              );
            })}
          </ul>

          <a
            href="https://github.com/mue/mue"
            target="_blank"
            rel="noreferrer"
            className="group mt-4 flex items-center gap-5 rounded-xl bg-card px-6 py-5 shadow-[0_0_0_1px_var(--border)] transition-colors hover:bg-secondary"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-muted">
              <FaGithub className="h-6 w-6" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block font-semibold">Build from source</span>
              <span className="mt-0.5 block text-sm text-muted-foreground">
                Mue is open source on GitHub. Build it yourself or contribute to the project.
              </span>
            </span>
            <ArrowUpRight className="ml-auto h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </section>

      {/* after install */}
      <section className="border-t border-border bg-muted/50 py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl">What happens next?</h2>
              <p className="mt-3 text-muted-foreground">Get up and running in under a minute.</p>
            </div>
            <Button variant="outline" asChild>
              <Link to="/docs/introduction">
                View Documentation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {steps.map((step) => (
              <NumberedStep
                key={step.number}
                number={step.number}
                title={step.title}
                description={step.description}
              />
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}

/** Live greeting and clock, set only on the client so server and hydrated markup match. */
function useNow() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(id);
  }, []);
  return now;
}

/** A browser window with Mue as the new tab, as the visitor will see it after installing. */
function NewTabPreview() {
  const photo = COVER_PHOTOS[0];
  const now = useNow();
  const hour = now?.getHours() ?? 12;
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <figure className="overflow-hidden rounded-xl bg-[#1b1b1b] shadow-[0_40px_80px_-32px_rgb(0_0_0/55%)]">
      <div aria-hidden="true" className="flex h-10 items-end gap-3 px-3">
        <span className="flex gap-1.5 self-center pr-2">
          {[0, 1, 2].map((dot) => (
            <span key={dot} className="h-2.5 w-2.5 rounded-full bg-white/15" />
          ))}
        </span>
        <span className="flex h-8 w-44 items-center gap-2 rounded-t-lg bg-[#2a2a2a] px-3 text-xs text-white/80">
          <Logo className="h-3.5 w-3.5 shrink-0" />
          New Tab
        </span>
      </div>
      <div className="relative isolate aspect-[16/10] text-white">
        <img
          src={photo.src}
          alt={`Mue's new tab, showing ${photo.location} photographed by ${photo.photographer}`}
          fetchPriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/25" />
        <div
          aria-hidden="true"
          className="flex h-full flex-col items-center justify-center text-center [text-shadow:0_0_10px_rgb(0_0_0/30%)]"
        >
          <p className="text-lg font-semibold sm:text-2xl">{now ? greeting : '\u00a0'}</p>
          <p className="tabular mt-1 text-5xl font-semibold sm:text-7xl">
            {now
              ? now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
              : '\u00a0'}
          </p>
        </div>
        <MuePhotoInfo
          location={photo.location}
          photographer={photo.photographer}
          className="absolute bottom-3 left-3 hidden max-w-[calc(100%-1.5rem)] sm:flex"
        />
      </div>
    </figure>
  );
}

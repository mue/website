'use client';

import { nudgeStyles } from '@mue/ui/motion-styles';
import { cn } from '@/app/lib/utils';
import { Suspense, use, useEffect, useState } from 'react';
import { FadeImage } from '@/app/components/ui/FadeImage';
import Link from 'next/link';

import { AlertTriangle, ArrowRight } from 'lucide-react';

import {
  ChromeIcon,
  EdgeIcon,
  FirefoxIcon,
  GitHubIcon,
  NaverIcon,
} from '@/app/components/BrandIcons';
import { Button } from '@/app/components/ui/Button';
import { SendToComputer } from '@/app/components/SendToComputer';
import { BrowserCard } from '@/app/[locale]/(site)/download/_components/BrowserCard';
import { NumberedStep } from '@/app/[locale]/(site)/download/_components/NumberedStep';
import { OtherPlaces } from '@/app/[locale]/(site)/download/_components/OtherPlaces';
import { COVER_PHOTOS } from '@/app/lib/cover-photos';
import { MuePhotoInfo } from '@/app/[locale]/(site)/_components/home/MueWidgets';
import Logo from '@/app/components/Logo';

import { BROWSER_STORE_URLS } from '@/app/lib/constants/browser-links';

export interface BrowserVersions {
  chrome: string | null;
  edge: string | null;
  firefox: string | null;
  whale: string | null;
}

const browsers = [
  {
    name: 'Chrome',
    Icon: ChromeIcon,
    store: 'Chrome Web Store',
    url: BROWSER_STORE_URLS.chrome,
    versionKey: 'chrome' as keyof BrowserVersions,
  },
  {
    name: 'Edge',
    Icon: EdgeIcon,
    store: 'Edge Add-ons',
    url: BROWSER_STORE_URLS.edge,
    versionKey: 'edge' as keyof BrowserVersions,
  },
  {
    name: 'Firefox',
    Icon: FirefoxIcon,
    store: 'Firefox Add-ons',
    url: BROWSER_STORE_URLS.firefox,
    versionKey: 'firefox' as keyof BrowserVersions,
  },
  {
    name: 'Whale',
    Icon: NaverIcon,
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
  if (ua.includes('OPR/')) return null;
  if (ua.includes('Whale/')) return 'Whale';
  if (ua.includes('Edg/')) return 'Edge';
  if (ua.includes('Firefox')) return 'Firefox';
  if (ua.includes('Chrome') || ua.includes('Chromium')) return 'Chrome';
  return null;
}

function isMobileDevice(): boolean {
  if (typeof window === 'undefined') return false;
  const isIPad = /Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1;

  return (
    isIPad ||
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
  );
}

function StoreVersion({
  versions,
  browser,
  prefix = '',
  fallback = null,
}: {
  versions: Promise<BrowserVersions>;
  browser: keyof BrowserVersions;
  prefix?: string;
  fallback?: string | null;
}) {
  const version = use(versions)[browser];
  if (!version) return fallback;

  return (
    <>
      {prefix}
      <span className="tabular">Version {version}</span>
    </>
  );
}

const versionSkeleton = (
  <span
    aria-hidden="true"
    className="inline-block h-3.5 w-20 animate-pulse rounded-md bg-accent align-middle"
  />
);

export function DownloadPage({ versions }: { versions: Promise<BrowserVersions> }) {
  const [detectedBrowser, setDetectedBrowser] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [detected, setDetected] = useState(false);

  useEffect(() => {
    setDetectedBrowser(detectBrowser());
    setIsMobile(isMobileDevice());
    setDetected(true);
  }, []);

  const isOpera = detected && navigator.userAgent.includes('OPR/');
  const isUnsupported = detected && !isMobile && detectedBrowser === null;
  const primary = browsers.find((b) => b.name === detectedBrowser) ?? browsers[0];

  return (
    <div>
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
                  Phone browsers don’t let an extension replace the new tab page. Send yourself the
                  link and open it on a computer with Chrome, Edge or Firefox.
                </p>
              </div>
            </div>
          )}

          {isUnsupported && (
            <div
              role="note"
              className="mb-10 flex gap-4 rounded-xl bg-card p-5 shadow-[0_0_0_1px_var(--border)]"
            >
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-brand-ink" />
              <div>
                <p className="font-semibold">Your browser isn't supported</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {isOpera && 'Opera doesn’t let extensions replace its new tab page. '}
                  Mue is available for Chrome, Edge, Firefox and Whale, and works in Brave and
                  Vivaldi through the Chrome Web Store. Open this page in one of them to install.
                </p>
              </div>
            </div>
          )}

          <div className="grid items-start gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
            <div>
              <h1 className="font-display text-balance text-[2.75rem] sm:text-6xl lg:text-[4.25rem]">
                Get Mue for {isMobile ? 'your computer' : (detectedBrowser ?? 'your browser')}
              </h1>
              <p className="mt-6 max-w-lg text-lg text-muted-foreground">
                A new tab page with a beautiful photo, a quote and the widgets you choose. Free,
                open source, with no account, and set up in under a minute.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
                {isMobile ? (
                  <SendToComputer />
                ) : (
                  <Button size="lg" asChild>
                    <a href={primary.url} target="_blank" rel="noreferrer">
                      <primary.Icon className="h-5 w-5" aria-hidden="true" />
                      Add to {primary.name}
                    </a>
                  </Button>
                )}
                <Link
                  href="/demo"
                  className="py-2 text-sm font-medium underline-offset-4 hover:underline"
                >
                  Try the live demo first
                </Link>
              </div>

              <p className="mt-4 text-sm text-muted-foreground">
                {primary.store}
                <Suspense fallback={<> · {versionSkeleton}</>}>
                  <StoreVersion versions={versions} browser={primary.versionKey} prefix=" · " />
                </Suspense>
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

      <section id="browsers" className="scroll-mt-20 py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
          <h2 className="font-display text-3xl sm:text-4xl">Pick your browser</h2>
          <p className="mt-3 text-muted-foreground">
            From each browser’s official store. A new version can reach some stores later than
            others. Brave and Vivaldi use the Chrome Web Store.
          </p>

          <ul className="mt-10 grid gap-px overflow-hidden rounded-xl bg-border shadow-[0_0_0_1px_var(--border)] sm:grid-cols-2">
            {browsers.map((browser) => {
              return (
                <BrowserCard
                  key={browser.name}
                  name={browser.name}
                  icon={browser.Icon}
                  store={browser.store}
                  url={browser.url}
                  version={
                    <Suspense fallback={versionSkeleton}>
                      <StoreVersion
                        versions={versions}
                        browser={browser.versionKey}
                        fallback="Latest version"
                      />
                    </Suspense>
                  }
                  isDetected={detectedBrowser === browser.name}
                />
              );
            })}
          </ul>

          <p className="mt-5 text-sm text-muted-foreground">
            Not sure how to replace your new tab page, or using another browser? Read{' '}
            <Link
              href="/blog/change-new-tab-page"
              className="font-medium text-foreground underline-offset-4 hover:underline"
            >
              how to change your new tab page
            </Link>{' '}
            or{' '}
            <Link
              href="/compare"
              className="font-medium text-foreground underline-offset-4 hover:underline"
            >
              how Mue compares with others
            </Link>
            .
          </p>

          <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
            <GitHubIcon className="h-4 w-4" aria-hidden="true" />
            Prefer to build it yourself?
            <a
              href="https://github.com/mue/mue"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-foreground underline-offset-4 hover:underline"
            >
              Get the source on GitHub
            </a>
          </p>
        </div>
      </section>

      <section className="border-t border-border bg-muted/50 py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl">What happens next?</h2>
              <p className="mt-3 text-muted-foreground">Get up and running in under a minute.</p>
            </div>
            <Button variant="outline" asChild>
              <Link href="/docs/introduction">
                View Documentation
                <ArrowRight className={cn('h-4 w-4', nudgeStyles.forward)} />
              </Link>
            </Button>
          </div>

          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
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

      <OtherPlaces />
    </div>
  );
}

function useNow() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(id);
  }, []);

  return now;
}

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
        <FadeImage
          src={photo.src}
          alt={`Mue's new tab, showing ${photo.location} photographed by ${photo.photographer}`}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          preload
          fetchPriority="high"
          className="-z-10 object-cover"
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

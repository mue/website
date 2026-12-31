import { nudgeStyles } from '@mue/ui/motion-styles';
import { cn } from '@/app/lib/utils';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';

import { ArrowUpRight, Heart, Monitor, Scale, ShieldCheck } from 'lucide-react';

import { Timeline } from '@/app/[locale]/(site)/about/_components/Timeline';
import { LegalContact } from '@/app/[locale]/(site)/_components/legal/LegalPage';
import {
  ChromeIcon,
  DiscordIcon,
  EdgeIcon,
  FirefoxIcon,
  GitHubIcon,
  NaverIcon,
  XIcon,
} from '@/app/components/BrandIcons';
import { BreadcrumbJsonLd } from '@/app/components/JsonLd';
import { Button } from '@/app/components/ui/Button';

import { BROWSER_STORE_URLS } from '@/app/lib/constants/browser-links';
import { OG_DEFAULTS, SITE_URL } from '@/app/lib/constants/site';

const TITLE = 'About the extension';
const DESCRIPTION =
  'How Mue went from a homepage for writers to a free, open-source new tab extension. Its history, the facts and its official pages.';

export const metadata: Metadata = {
  alternates: { canonical: '/about' },
  title: `${TITLE} | Mue`,
  description: DESCRIPTION,
  openGraph: { ...OG_DEFAULTS, title: TITLE, description: DESCRIPTION, url: '/about' },
};

const link =
  'font-medium text-foreground underline decoration-foreground/35 underline-offset-4 transition-colors hover:text-brand-ink hover:decoration-brand';

const facts = [
  {
    label: 'What it is',
    headline: 'New tab extension',
    detail: 'For Chrome, Edge, Firefox and Whale on a computer.',
    Icon: Monitor,
  },
  {
    label: 'Price',
    headline: 'Completely free',
    detail: 'No paid version, no account and no advertising in the extension.',
    Icon: Heart,
  },
  {
    label: 'Licence',
    headline: 'BSD 3-Clause',
    detail: (
      <>
        Open source, with the{' '}
        <a href="https://github.com/mue/mue" target="_blank" rel="noreferrer" className={link}>
          code on GitHub
        </a>
        .
      </>
    ),
    Icon: Scale,
  },
  {
    label: 'Privacy',
    headline: 'No analytics',
    detail: (
      <>
        The{' '}
        <Link href="/privacy" className={link}>
          privacy policy
        </Link>{' '}
        lists every service it contacts.
      </>
    ),
    Icon: ShieldCheck,
  },
] as const;

const stores = [
  { name: 'Chrome Web Store', href: BROWSER_STORE_URLS.chrome, Icon: ChromeIcon },
  { name: 'Edge Add-ons', href: BROWSER_STORE_URLS.edge, Icon: EdgeIcon },
  { name: 'Firefox Add-ons', href: BROWSER_STORE_URLS.firefox, Icon: FirefoxIcon },
  { name: 'Whale Store', href: BROWSER_STORE_URLS.whale, Icon: NaverIcon },
];

const community = [
  { name: 'GitHub', href: 'https://github.com/mue', Icon: GitHubIcon },
  { name: 'Discord', href: 'https://discord.gg/zv8C9F8', Icon: DiscordIcon },
  { name: 'X', href: 'https://x.com/getmue', Icon: XIcon },
];

type AboutSectionProps = { title: string; intro?: ReactNode; children: ReactNode };

function AboutSection({ title, intro, children }: AboutSectionProps) {
  return (
    <section className="grid grid-cols-[minmax(0,1fr)] gap-8 border-t border-border pt-10 first:border-t-0 first:pt-0 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
      <div>
        <h2 className="font-display text-3xl">{title}</h2>
        {intro && <p className="mt-4 text-pretty text-muted-foreground">{intro}</p>}
      </div>

      <div>{children}</div>
    </section>
  );
}

function PageLinks({ pages, className }: { pages: typeof community; className: string }) {
  return (
    <ul className={cn('grid gap-3', className)}>
      {pages.map(({ name, href, Icon }) => (
        <li key={name}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-3 rounded-xl bg-muted/60 px-5 py-4 font-medium transition-colors hover:bg-muted"
          >
            <Icon className="size-5 shrink-0" aria-hidden="true" />
            <span className="flex-1">{name}</span>
            <ArrowUpRight
              className={cn('size-4 text-muted-foreground', nudgeStyles.out)}
              aria-hidden="true"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function AboutPage() {
  return (
    <>
      <div className="mx-auto w-full max-w-6xl px-6 pt-16 sm:pt-24 lg:px-12">
        <BreadcrumbJsonLd
          items={[
            { position: 1, name: 'Home', item: `${SITE_URL}/` },
            { position: 2, name: 'About', item: `${SITE_URL}/about` },
          ]}
        />

        <header className="max-w-3xl">
          <h1 className="font-display text-[2.75rem] text-balance sm:text-6xl lg:text-7xl">
            A better new tab, made by volunteers.
          </h1>
          <p className="mt-6 text-lg text-pretty text-muted-foreground">
            Mue began as a page to motivate a small writing team. Today, more than 5,000 people open
            it every month and more than 50 have helped to make it so far.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            <Button size="lg" asChild>
              <Link href="/download">Download Mue</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="https://github.com/mue/mue" target="_blank" rel="noreferrer">
                <GitHubIcon className="size-4" />
                Help make it
              </a>
            </Button>
          </div>
        </header>
      </div>

      <Timeline />

      <div className="mx-auto w-full max-w-6xl px-6 pb-24 sm:pb-32 lg:px-12">
        <div className="mt-24 space-y-20 sm:mt-32">
          <AboutSection
            title="The facts"
            intro="Mue is short for Modifiable, User-centric, Experience."
          >
            <dl className="grid gap-3 sm:grid-cols-2">
              {facts.map(({ label, headline, detail, Icon }) => (
                <div key={label} className="flex flex-col rounded-xl bg-muted/60 p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <dt className="font-caption text-xs text-muted-foreground">{label}</dt>
                    <Icon className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  </div>
                  <dd className="mt-3">
                    <p className="text-lg font-semibold text-foreground">{headline}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{detail}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </AboutSection>

          <AboutSection
            title="Where to find us"
            intro="Only get Mue from these pages. Files offered anywhere else aren’t ours."
          >
            <div className="grid gap-3">
              <PageLinks pages={stores} className="sm:grid-cols-2" />
              <PageLinks pages={community} className="sm:grid-cols-3" />
            </div>
          </AboutSection>

          <LegalContact>Ask us anything about Mue.</LegalContact>
        </div>
      </div>
    </>
  );
}

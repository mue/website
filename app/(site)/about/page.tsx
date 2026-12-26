import { nudgeStyles } from '@mue/ui/motion-styles';
import { cn } from '@/app/lib/utils';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { ArrowUpRight, Download } from 'lucide-react';

import { Timeline } from '@/app/(site)/about/_components/Timeline';
import { LegalCard, LegalContact } from '@/app/(site)/_components/legal/LegalPage';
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
import { CopyButton } from '@/app/components/ui/CopyButton';

import { BROWSER_STORE_URLS } from '@/app/lib/constants/browser-links';
import { OG_DEFAULTS, SITE_URL } from '@/app/lib/constants/site';

const TITLE = 'About Mue: our story since 2017';
const DESCRIPTION =
  'How Mue went from a homepage for writers to a free, open-source new tab extension. Its history, the facts, its official pages, and screenshots you may use.';

export const metadata: Metadata = {
  alternates: { canonical: '/about' },
  title: `${TITLE} | Mue`,
  description: DESCRIPTION,
  openGraph: { ...OG_DEFAULTS, title: TITLE, description: DESCRIPTION, url: '/about' },
};

const SHORT =
  'Mue is a free, open-source browser extension that replaces the new tab page with a photo, a clock, a quote and the widgets you choose.';

const LONG = `${SHORT} It works in Chrome, Edge, Firefox and Naver Whale, needs no account and has no paid version. Volunteers have made it in the open since 2018, and people share photo and quote packs for it in its marketplace.`;

const link = 'font-medium text-foreground underline underline-offset-4';

const facts: [label: string, value: ReactNode][] = [
  ['What it is', 'A new tab extension for Chrome, Edge, Firefox and Whale on a computer'],
  ['Price', 'Free, with no paid version, no account and no advertising in the extension'],
  [
    'Licence',
    <>
      BSD 3-Clause, with the{' '}
      <a href="https://github.com/mue/mue" className={link}>
        code on GitHub
      </a>
    </>,
  ],
  [
    'Privacy',
    <>
      No analytics in the extension. The{' '}
      <Link href="/privacy" className={link}>
        privacy policy
      </Link>{' '}
      lists every service it contacts
    </>,
  ],
];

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

const screenshots = [
  {
    src: '/guides/clock-digital.webp',
    alt: 'Mue with a digital clock and a quote over a photo of a hall in Palma, Spain',
    credit: 'Photo by Alex Sparkes',
  },
  {
    src: '/guides/to-do-list.webp',
    alt: 'Mue with its to-do list open over a photo of the view from a ruin in Cheshire, UK',
    credit: 'Photo by David Ralph',
  },
  {
    src: '/guides/clock-analogue.webp',
    alt: 'Mue with an analogue clock over a photo of the coast in Palma, Spain',
    credit: 'Photo by Alex Sparkes',
  },
  {
    src: '/guides/clock-stacked.webp',
    alt: 'Mue with hours above minutes over a photo of a river in Dovedale, UK',
    credit: 'Photo by Isaac Saunders',
  },
];

type AboutSectionProps = { title: string; intro?: ReactNode; children: ReactNode };

function Quotable({ label, text }: { label: string; text: string }) {
  return (
    <LegalCard>
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-semibold text-foreground">{label}</h3>
        <CopyButton text={text} />
      </div>
      <p className="mt-2 text-[0.9375rem] text-muted-foreground">{text}</p>
    </LegalCard>
  );
}

function AboutSection({ title, intro, children }: AboutSectionProps) {
  return (
    <section className="grid grid-cols-[minmax(0,1fr)] gap-8 border-t border-border pt-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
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
    <div className="mx-auto w-full max-w-6xl px-6 pt-16 pb-24 sm:pt-24 sm:pb-32 lg:px-12">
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
          Mue began as a page to motivate a few writers. Today more than 5,000 people open it every
          month, more than 50 have helped to make it, and it is still free and open source.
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

      <section aria-labelledby="timeline" className="mt-24 sm:mt-32">
        <h2 id="timeline" className="font-display text-[2.25rem] sm:text-5xl">
          Watch a new tab grow up
        </h2>
        <p className="mt-5 max-w-xl text-lg text-pretty text-muted-foreground">
          The same page, from 2017 to today. The oldest three are the original files, opened again
          in a browser of 2026.
        </p>

        <div className="mt-14 lg:mt-0">
          <Timeline />
        </div>
      </section>

      <div className="mt-24 space-y-20 sm:mt-32">
        <AboutSection
          title="The facts"
          intro="Mue is short for modifiable, user-centric, experience."
        >
          <dl className="-mt-3 divide-y divide-border">
            {facts.map(([label, value]) => (
              <div key={label} className="grid gap-1 py-3 sm:grid-cols-[9rem_minmax(0,1fr)]">
                <dt className="font-semibold">{label}</dt>
                <dd className="text-muted-foreground">{value}</dd>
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

        <AboutSection
          title="Writing about Mue?"
          intro={
            <>
              Use these words and pictures without asking, and keep the photo credits. The logo is
              on the{' '}
              <Link href="/branding" className={link}>
                branding page
              </Link>
              .
            </>
          }
        >
          <div className="grid gap-3">
            <Quotable label="In one sentence" text={SHORT} />
            <Quotable label="In a paragraph" text={LONG} />
          </div>

          <ul className="mt-8 grid gap-x-3 gap-y-6 sm:grid-cols-2">
            {screenshots.map(({ src, alt, credit }) => (
              <li key={src}>
                <Image
                  src={src}
                  alt={alt}
                  width={1440}
                  height={900}
                  sizes="(min-width: 640px) 24rem, 100vw"
                  className="h-auto w-full rounded-xl"
                />
                <div className="mt-3 flex items-center justify-between gap-4 text-sm text-muted-foreground">
                  <p>{credit}</p>
                  <a href={src} download className={`${link} inline-flex shrink-0 gap-1.5`}>
                    <Download className="mt-0.5 size-3.5" aria-hidden="true" />
                    Download
                  </a>
                </div>
              </li>
            ))}
          </ul>
          <p className="plate-caption mt-6">The screenshots show version 7.6.</p>
        </AboutSection>

        <LegalContact>Ask us anything about Mue, or for a picture that isn’t here.</LegalContact>
      </div>
    </div>
  );
}

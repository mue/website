import { nudgeStyles } from '@mue/ui/motion-styles';
import { cn } from '@/app/lib/utils';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { ArrowRight, Download } from 'lucide-react';

import { LegalCard, LegalContact, LegalSection } from '@/app/(site)/_components/legal/LegalPage';
import { BreadcrumbJsonLd } from '@/app/components/JsonLd';
import { Button } from '@/app/components/ui/Button';
import { CopyButton } from '@/app/components/ui/CopyButton';

import { BROWSER_STORE_URLS } from '@/app/lib/constants/browser-links';
import { OG_DEFAULTS, SITE_URL } from '@/app/lib/constants/site';

const TITLE = 'What is Mue? Facts, logos and screenshots';
const DESCRIPTION =
  'Mue is a free, open-source new tab extension for Chrome, Edge and Firefox. What it does, who makes it, its official pages, and screenshots you may use.';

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
  ['Kind of product', 'New tab extension for web browsers on a computer'],
  ['Price', 'Free, with no paid version and no advertising in the extension'],
  ['Account', 'None'],
  ['First released', '2018'],
  ['Made by', 'The Mue Authors, a group of volunteers. More than 50 people have worked on it'],
  ['Used by', 'More than 5,000 people a month'],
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

const official = [
  ['Website', SITE_URL],
  ['Chrome Web Store', BROWSER_STORE_URLS.chrome],
  ['Edge Add-ons', BROWSER_STORE_URLS.edge],
  ['Firefox Add-ons', BROWSER_STORE_URLS.firefox],
  ['Whale Store', BROWSER_STORE_URLS.whale],
  ['GitHub', 'https://github.com/mue'],
  ['Discord', 'https://discord.gg/zv8C9F8'],
  ['X', 'https://x.com/getmue'],
] as const;

const screenshots = [
  {
    src: '/guides/clock-digital.webp',
    alt: 'Mue with a digital clock and a quote over a photo of a hall in Palma, Spain',
    credit: 'Photo in the background by Alex Sparkes',
  },
  {
    src: '/guides/to-do-list.webp',
    alt: 'Mue with its to-do list open over a photo of the view from a ruin in Cheshire, UK',
    credit: 'Photo in the background by David Ralph',
  },
  {
    src: '/guides/clock-analogue.webp',
    alt: 'Mue with an analogue clock over a photo of the coast in Palma, Spain',
    credit: 'Photo in the background by Alex Sparkes',
  },
  {
    src: '/guides/clock-stacked.webp',
    alt: 'Mue with hours above minutes over a photo of a river in Dovedale, UK',
    credit: 'Photo in the background by Isaac Saunders',
  },
];

function Quotable({ label, text }: { label: string; text: string }) {
  return (
    <LegalCard>
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-semibold text-foreground">{label}</h3>
        <CopyButton text={text} />
      </div>
      <p className="mt-2 text-[0.9375rem]">{text}</p>
    </LegalCard>
  );
}

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-6 pt-16 pb-24 sm:pt-24 sm:pb-32">
      <BreadcrumbJsonLd
        items={[
          { position: 1, name: 'Home', item: `${SITE_URL}/` },
          { position: 2, name: 'About', item: `${SITE_URL}/about` },
        ]}
      />

      <header>
        <h1 className="font-display text-[2.5rem] text-balance sm:text-6xl">What is Mue?</h1>
        <p className="mt-6 text-lg text-pretty text-muted-foreground">{LONG}</p>
        <div className="mt-8 flex flex-wrap gap-2">
          <Button size="lg" asChild>
            <Link href="/download">Download Mue</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/demo">
              Try it here
              <ArrowRight className={cn('h-4 w-4', nudgeStyles.forward)} />
            </Link>
          </Button>
        </div>
      </header>

      <div className="mt-16 space-y-14">
        <LegalSection title="The facts">
          <dl className="divide-y divide-border border-y border-border">
            {facts.map(([label, value]) => (
              <div key={label} className="grid gap-1 py-3 sm:grid-cols-[11rem_minmax(0,1fr)]">
                <dt className="font-semibold text-foreground">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </LegalSection>

        <LegalSection title="What does the name mean?">
          <p>
            Mue stands for the three ideas behind it: <strong>M</strong>odifiable,{' '}
            <strong>u</strong>ser-centric, <strong>e</strong>xperience.
          </p>
        </LegalSection>

        <LegalSection title="Mue’s official pages">
          <p>
            Only get the extension from these. Sites that offer Mue as a file to download aren’t
            ours, and the file may be old or changed.
          </p>
          <ul className="grid gap-2 sm:grid-cols-2">
            {official.map(([name, href]) => (
              <li key={name}>
                <a href={href} className={link}>
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </LegalSection>

        <LegalSection title="Writing about Mue">
          <p>
            You are welcome to use these words and pictures in an article, a video or a list. You
            don’t have to ask. The name is written Mue, not MUE, and “Mue, the new tab extension”
            helps people who don’t know it.
          </p>
          <div className="grid gap-4">
            <Quotable label="In one sentence" text={SHORT} />
            <Quotable label="In a paragraph" text={LONG} />
          </div>
        </LegalSection>

        <LegalSection title="Screenshots">
          <p>These show version 7.6. Please keep the credit for the photo behind it.</p>
          <ul className="grid gap-6 sm:grid-cols-2">
            {screenshots.map(({ src, alt, credit }) => (
              <li key={src}>
                <Image
                  src={src}
                  alt={alt}
                  width={1440}
                  height={900}
                  sizes="(min-width: 640px) 27rem, 100vw"
                  className="h-auto w-full rounded-xl"
                />
                <div className="mt-3 flex items-start justify-between gap-4 text-sm">
                  <p>{credit}</p>
                  <a href={src} download className={`${link} inline-flex shrink-0 gap-1.5`}>
                    <Download className="mt-0.5 h-3.5 w-3.5" aria-hidden />
                    Download
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </LegalSection>

        <LegalSection title="Logo">
          <p>
            The logo comes as SVG and PNG on the{' '}
            <Link href="/branding" className={link}>
              branding page
            </Link>
            , with the colours and a few rules for using it.
          </p>
        </LegalSection>

        <LegalContact>Ask us anything about Mue, or for a picture that isn’t here.</LegalContact>
      </div>
    </div>
  );
}

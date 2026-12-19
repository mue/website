'use client';

import * as React from 'react';
import Image from 'next/image';
import { FadeImage } from '@/app/components/ui/FadeImage';
import Link from 'next/link';

import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleDot,
  Image as ImageIcon,
  Languages,
  Quote as QuoteIcon,
  ShieldCheck,
} from 'lucide-react';

import {
  ChromeIcon,
  DiscordIcon,
  EdgeIcon,
  FirefoxIcon,
  GitHubIcon,
  NaverIcon,
} from '@/app/components/BrandIcons';
import { Button } from '@/app/components/ui/Button';
import { Skeleton } from '@/app/components/ui/Skeleton';
import { Cover } from '@/app/(site)/_components/home/Cover';
import { COVER_PHOTOS } from '@/app/lib/cover-photos';
import type { HomeCover, HomeQuote } from '@/app/server/api/home-cover';
import { MueAuthorCard, MuePhotoInfo, MueSwitch } from '@/app/(site)/_components/home/MueWidgets';
import Logo from '@/app/components/Logo';
import { SoftwareApplicationJsonLd } from '@/app/components/JsonLd';
import { BROWSER_STORE_URLS } from '@/app/lib/constants/browser-links';
import type { ShowcaseItem } from '@/app/lib/showcase';

const stats = [
  { value: '2018', label: 'Maintained since' },
  { value: '5,000+', label: 'Monthly active users', shortLabel: 'Active users' },
  { value: '10M+', label: 'Tabs opened' },
];

const browsers = [
  { name: 'Chrome', Icon: ChromeIcon, url: BROWSER_STORE_URLS.chrome },
  { name: 'Edge', Icon: EdgeIcon, url: BROWSER_STORE_URLS.edge },
  { name: 'Firefox', Icon: FirefoxIcon, url: BROWSER_STORE_URLS.firefox },
  { name: 'Whale', Icon: NaverIcon, url: BROWSER_STORE_URLS.whale },
];

export function HomePage({
  cover,
  quote,
  setups,
}: {
  cover: Promise<HomeCover>;
  quote: Promise<HomeQuote>;
  setups: ShowcaseItem[];
}) {
  return (
    <div className="relative">
      <SoftwareApplicationJsonLd />

      <Cover cover={cover} quote={quote} />

      {/* proof and platforms */}
      <section className="border-b border-border">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-12 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16 lg:px-12">
          <dl className="grid grid-cols-3 divide-x divide-border">
            {stats.map(({ value, label, shortLabel }) => (
              <div key={label} className="flex flex-col-reverse gap-1.5 px-4 first:pl-0 sm:px-8">
                <dt className="text-sm text-muted-foreground">
                  {shortLabel ? (
                    <>
                      <span className="sm:hidden">{shortLabel}</span>
                      <span className="hidden sm:inline">{label}</span>
                    </>
                  ) : (
                    label
                  )}
                </dt>
                <dd className="font-display tabular text-3xl sm:text-4xl">{value}</dd>
              </div>
            ))}
          </dl>
          <div>
            <p className="text-sm text-muted-foreground">Available for</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {browsers.map(({ name, Icon, url }) => (
                <li key={name}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-10 items-center gap-2 rounded-lg bg-card px-4 text-sm font-semibold shadow-[0_0_0_1px_var(--border)] transition-colors hover:bg-secondary"
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* features: one shared layout, alternating sides */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
          <header className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-[2.5rem] sm:text-6xl">
              Features that make a difference.
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Mue boasts unique widgets and a design tailored towards productivity and wellbeing.
            </p>
          </header>

          <div className="mt-20 flex flex-col gap-24 lg:mt-24 lg:gap-32">
            <BackgroundsPlate />
            <QuotesPlate quote={quote} />
            <PrivacyPlate />
          </div>
        </div>
      </section>

      <InAction setups={setups} />

      <Community />

      {/* closing call to action, set on one of Mue's photos */}
      <section className="relative isolate overflow-hidden bg-ink">
        <FadeImage
          src={COVER_PHOTOS[5].src}
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          className="-z-10 object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/50" />
        <div className="mx-auto flex max-w-4xl flex-col items-center px-6 py-20 text-center text-white sm:py-24">
          <Logo className="h-12 w-12" aria-hidden="true" />
          <h2 className="font-display mt-5 text-[clamp(2rem,3.6vw,3rem)] [text-shadow:0_2px_24px_rgba(0,0,0,0.25)]">
            <span className="whitespace-nowrap">Modifiable.</span>{' '}
            <span className="whitespace-nowrap">User-centric.</span>{' '}
            <span className="whitespace-nowrap">Experience.</span>
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button variant="brand" size="lg" asChild>
              <Link href="/download">
                Get Started <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 text-white shadow-[0_0_0_1px_rgb(255_255_255/0.3)] backdrop-blur-md hover:bg-white/20"
              asChild
            >
              <Link href="/demo">Try it now</Link>
            </Button>
          </div>
          <p className="mt-5 text-sm text-white/70">Free for Chrome, Edge, Firefox and Whale.</p>
        </div>
      </section>
    </div>
  );
}

/** One feature row: text on one side, a same-sized visual on the other. */
function Feature({
  icon: Icon,
  title,
  description,
  bullets,
  link,
  visual,
  reverse = false,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  bullets: string[];
  link: React.ReactNode;
  visual: React.ReactNode;
  reverse?: boolean;
}) {
  return (
    <article className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-20">
      <div className={reverse ? 'lg:order-last' : undefined}>
        <span className="grid h-12 w-12 place-items-center rounded-full bg-card text-brand-ink shadow-[0_0_0_1px_var(--border)]">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 className="font-display mt-6 text-[2rem] sm:text-[2.5rem]">{title}</h3>
        <p className="mt-4 max-w-lg text-lg text-muted-foreground">{description}</p>
        <ul className="mt-6 flex max-w-lg flex-col gap-2">
          {bullets.map((bullet) => (
            <li
              key={bullet}
              className="flex items-center gap-3 rounded-xl bg-card px-4 py-3 text-[0.9375rem] shadow-[0_0_0_1px_var(--border)]"
            >
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand/15 text-brand-ink">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              {bullet}
            </li>
          ))}
        </ul>
        <div className="mt-8">{link}</div>
      </div>
      <div className="relative isolate aspect-[4/3] overflow-hidden rounded-xl bg-ink shadow-[0_0_0_1px_var(--border)]">
        {visual}
      </div>
    </article>
  );
}

/** Coastline around Cheshire (53.19, -2.53), 18° wide, from Natural Earth 1:110m land. */
const CHESHIRE_MAP =
  'M26.3,58.5L16.5,63.9L8.6,62.5L13.1,53.0L10.2,43.5L17.8,36.1L22.0,31.6L26.6,31.2L32.6,37.1L29.6,43.7L30.5,50.3L26.3,58.5ZM47.4,-4.1L41.4,7.3L47.1,5.9L53.2,5.9L51.7,14.3L46.7,23.3L52.5,23.9L57.9,36.5L61.7,38.0L65.1,48.7L66.7,52.4L73.4,54.2L72.7,60.0L69.9,62.6L72.1,67.2L67.1,71.9L59.7,71.8L50.2,74.2L47.6,72.5L44.0,76.6L38.8,75.6L34.9,78.9L32.0,77.2L40.1,68.0L45.1,66.0L36.4,64.5L34.8,61.0L40.6,58.2L37.6,53.2L38.6,47.2L46.9,48.0L47.7,42.6L43.9,36.6L37.1,34.9L35.8,32.3L37.8,27.9L36.0,25.2L33.0,29.8L32.7,20.3L29.9,15.2L31.9,4.5L36.2,-4.0L40.7,-3.2L47.4,-4.1ZM105.0,-5.0L105.0,105.0L52.9,105.0L51.7,103.2L47.6,99.0L39.1,95.9L38.5,89.8L45.7,87.9L55.1,90.1L53.3,80.5L58.6,84.1L71.5,77.4L73.2,70.3L78.0,68.5L82.5,66.7L85.3,64.3L90.2,50.9L97.8,47.0L102.4,47.3L103.5,45.3L105.0,45.1L105.0,1.2L103.2,1.8L95.5,-3.6L95.3,-5.0Z';

function BackgroundsPlate() {
  const photo = COVER_PHOTOS[1];
  return (
    <Feature
      icon={ImageIcon}
      title="Beautiful backgrounds that inspire"
      description="Pick from our selection of exclusive library, choose your own, or explore the Marketplace for community packs."
      bullets={[
        'Hand-picked selection from our in-house photography team',
        'Community submitted packs available in the Marketplace',
      ]}
      link={
        <Button variant="outline" asChild>
          <Link href="/showcase?view=photography">
            Meet the photographers <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Button>
      }
      visual={
        <>
          <FadeImage
            src={photo.src}
            alt={`${photo.location}, photographed by ${photo.photographer}`}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="-z-10 object-cover"
          />
          {/* Mue sets photo information bottom-left, 1rem in */}
          <MuePhotoInfo
            location={photo.location}
            photographer={photo.photographer}
            mapPath={CHESHIRE_MAP}
            className="absolute bottom-4 left-4 max-w-[calc(100%-2rem)] sm:min-w-[320px]"
          />
        </>
      }
    />
  );
}

function QuoteFigure({ quote: quotePromise }: { quote: Promise<HomeQuote> }) {
  const quote = React.use(quotePromise);
  // Mue's .quotediv: bold white quote, then the author card, 10px apart
  return (
    <figure className="flex h-full flex-col items-center justify-center gap-5 px-6 text-center text-white [text-shadow:0_0_10px_rgb(0_0_0/30%)]">
      <blockquote className="max-w-sm text-xl leading-snug font-bold text-balance sm:text-2xl">
        {quote.quote}
      </blockquote>
      {quote.author && (
        <figcaption className="max-w-full">
          <MueAuthorCard author={quote.author} occupation={quote.authorOccupation} />
        </figcaption>
      )}
    </figure>
  );
}

function QuoteSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading quote"
      className="flex h-full flex-col items-center justify-center gap-3 px-6"
    >
      <Skeleton className="h-6 w-full max-w-sm bg-white/15" />
      <Skeleton className="h-6 w-3/4 max-w-xs bg-white/15" />
      <Skeleton className="mt-3 h-12 w-48 rounded-xl bg-white/15" />
    </div>
  );
}

function QuotesPlate({ quote }: { quote: Promise<HomeQuote> }) {
  const photo = COVER_PHOTOS[3];
  return (
    <Feature
      reverse
      icon={QuoteIcon}
      title="Quotes to keep you motivated"
      description="Get inspiration, humour or wisdom from our massive library of quote packs in multiple languages."
      bullets={[
        'Hand-picked quotes that inspire and motivate',
        'Movie quotes, memes and more options in the Marketplace',
      ]}
      link={
        <Button variant="outline" asChild>
          <Link href="/marketplace">
            Browse quote packs <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Button>
      }
      visual={
        <>
          <FadeImage
            src={photo.src}
            alt=""
            aria-hidden="true"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="-z-10 object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/45" />
          <React.Suspense fallback={<QuoteSkeleton />}>
            <QuoteFigure quote={quote} />
          </React.Suspense>
        </>
      }
    />
  );
}

function PrivacyPlate() {
  const photo = COVER_PHOTOS[4];
  return (
    <Feature
      icon={ShieldCheck}
      title="Keeping your data secure"
      description="Mue is open-source and contains no tracking. All data is stored on device and is never shared without your consent."
      bullets={['No personal data collection', 'Fully open source on GitHub']}
      link={
        <Button variant="outline" asChild>
          <a href="https://github.com/mue/mue" target="_blank" rel="noreferrer">
            Read the code <ArrowUpRight className="h-4 w-4" />
          </a>
        </Button>
      }
      visual={
        <>
          <FadeImage
            src={photo.src}
            alt=""
            aria-hidden="true"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="-z-10 object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/40" />
          {/* Mue's settings modal, Advanced section, with its real privacy options */}
          <div className="flex h-full items-center justify-center p-5 sm:p-8">
            <div className="w-full max-w-md rounded-xl bg-white p-6 text-left text-black shadow-[0_0_0_1px_rgb(0_0_0/10%)] dark:bg-[#0a0a0a] dark:text-white dark:shadow-[0_0_0_1px_rgb(255_255_255/10%)]">
              <p className="text-2xl font-semibold">Advanced</p>
              <div className="mt-4 flex flex-col divide-y divide-black/10 dark:divide-white/10">
                {[
                  {
                    label: 'Offline mode',
                    subtitle: 'When enabled, all requests to online services will be disabled.',
                  },
                  {
                    label: 'Use DuckDuckGo Image Proxy',
                    subtitle: 'Proxy marketplace and photo pack images through DuckDuckGo.',
                  },
                ].map((row) => (
                  <div key={row.label} className="flex items-center gap-4 py-3.5">
                    <div className="min-w-0 flex-1">
                      <p className="text-[0.9375rem]">{row.label}</p>
                      <p className="mt-0.5 text-xs text-[#333] dark:text-[#a0a0a0]">
                        {row.subtitle}
                      </p>
                    </div>
                    <MueSwitch checked />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      }
    />
  );
}

/**
 * Community setups shown as they really appear: a full new tab inside a browser frame.
 * The order is shuffled per request. Arrows on the stage step through it; the strip jumps.
 */
function InAction({ setups }: { setups: ShowcaseItem[] }) {
  const [index, setIndex] = React.useState(0);
  const current = setups[index];
  const go = (step: number) => setIndex((i) => (i + step + setups.length) % setups.length);

  const arrowButton =
    'grid h-12 w-12 place-items-center rounded-full bg-black/60 text-white backdrop-blur-md transition-[background-color,scale] hover:bg-black/80 active:scale-95 sm:h-14 sm:w-14';

  return (
    <section
      className="dark bg-black py-24 text-foreground sm:py-32"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(-1);
        if (e.key === 'ArrowRight') go(1);
      }}
    >
      <div className="mx-auto w-full max-w-6xl px-6 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="font-display text-[2.25rem] sm:text-5xl">See Mue in action</h2>
            <p className="mt-4 max-w-xl text-lg text-muted-foreground">
              Explore creative setups from our users. Each tab is a unique expression of how Mue can
              be customised.
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/showcase">
              View the showcase <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* the browser: one tab, Mue as the new tab page */}
        <figure className="mt-12 overflow-hidden rounded-xl bg-[#1b1b1b] shadow-[0_40px_80px_-32px_rgb(0_0_0/80%)]">
          <div aria-hidden="true" className="flex h-10 items-end gap-3 px-3">
            <span className="flex gap-1.5 self-center pr-2">
              {[0, 1, 2].map((dot) => (
                <span key={dot} className="h-2.5 w-2.5 rounded-full bg-white/15" />
              ))}
            </span>
            <span className="flex h-8 w-48 items-center gap-2 rounded-t-lg bg-[#2a2a2a] px-3 text-xs text-white/80">
              <Logo className="h-3.5 w-3.5 shrink-0" />
              New Tab
            </span>
          </div>
          <div className="relative aspect-[19/10] bg-black">
            {setups.map((s, i) => (
              <Image
                key={s.id}
                src={s.imageUrl}
                alt={i === index ? `${s.author}'s Mue setup: ${s.description}` : ''}
                aria-hidden={i !== index}
                fill
                sizes="(min-width: 72rem) 72rem, 100vw"
                loading={i === 0 ? 'eager' : 'lazy'}
                className={`object-contain transition-[opacity,filter,scale] duration-700 ease-out-expo motion-reduce:transition-none ${
                  i === index ? 'scale-100 opacity-100 blur-none' : 'scale-[1.02] opacity-0 blur-sm'
                }`}
              />
            ))}
            <div data-js-only className="absolute inset-y-0 left-0 flex items-center pl-3 sm:pl-5">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous setup"
                className={arrowButton}
              >
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <div data-js-only className="absolute inset-y-0 right-0 flex items-center pr-3 sm:pr-5">
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next setup"
                className={arrowButton}
              >
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
          </div>
        </figure>

        <div
          aria-live="polite"
          className="mt-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2"
        >
          <p className="min-w-0 text-lg">
            <span className="font-semibold">{current.author}</span>
            <span className="text-muted-foreground"> - {current.description}</span>
          </p>
          <p className="tabular text-sm text-muted-foreground">
            {index + 1} of {setups.length}
          </p>
        </div>

        {/* every setup, one tap away */}
        <ul className="mt-7 grid grid-cols-4 gap-2 py-1 sm:grid-cols-7 sm:gap-3">
          {setups.map((s, i) => (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show ${s.author}'s setup`}
                aria-current={i === index}
                className={`block w-full overflow-hidden rounded-lg transition-[opacity,box-shadow] duration-300 ${
                  i === index
                    ? 'opacity-100 shadow-[0_0_0_2px_var(--brand)]'
                    : 'opacity-45 hover:opacity-90'
                }`}
              >
                <FadeImage
                  src={s.imageUrl}
                  alt=""
                  width={1900}
                  height={1000}
                  sizes="(min-width: 640px) 10rem, 25vw"
                  className="aspect-[19/10] h-auto w-full object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const waysIn = [
  {
    Icon: GitHubIcon,
    title: 'Contribute code',
    body: 'Browse the source and open a pull request.',
    href: 'https://github.com/mue/mue',
  },
  {
    Icon: CircleDot,
    title: 'Report issues and ideas',
    body: 'Found a bug or want something new? Open an issue.',
    href: 'https://github.com/mue/mue/issues',
  },
  {
    Icon: DiscordIcon,
    title: 'Share your setup',
    body: 'Post your tab on Discord for the showcase.',
    href: 'https://discord.gg/zv8C9F8',
  },
  {
    Icon: Languages,
    title: 'Translate Mue',
    body: 'Help bring Mue to your language.',
    href: '/docs/translations',
  },
] as const;

const colophon = [
  { label: 'In the open since', value: '2018' },
  { label: 'Collaborators', value: '50+' },
  { label: 'GitHub stars', value: '700+' },
  { label: 'Forks', value: '70+' },
  { label: 'Monthly users', value: '5,000+' },
  { label: 'Tabs opened', value: '10M+' },
] as const;

/** An orange card of the community's facts beside a card for each way to take part. */
function Community() {
  const card =
    'group relative flex flex-col rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:bg-muted sm:p-7';

  return (
    <section className="py-28 sm:py-36">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
        <h2 className="font-display text-[3.25rem] leading-[0.95] text-balance sm:text-7xl lg:text-[5.5rem]">
          Built by you, for you.
        </h2>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
          Developed in the open with a community of users from around the world.
        </p>

        <div className="mt-14 grid gap-4 lg:mt-16 lg:grid-cols-12">
          <div className="flex flex-col rounded-xl bg-brand p-7 text-ink sm:p-9 lg:col-span-5">
            <p className="font-display text-2xl sm:text-3xl">The project so far</p>
            <dl className="mt-8 grid flex-1 grid-cols-2 content-center gap-x-6 gap-y-7">
              {colophon.map(({ label, value }) => (
                <div key={label} className="flex flex-col-reverse">
                  <dt className="mt-1 text-sm text-ink/75">{label}</dt>
                  <dd className="tabular font-display text-4xl sm:text-5xl">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {waysIn.map(({ Icon, title, body, href }) => {
              const external = href.startsWith('http');
              const Arrow = external ? ArrowUpRight : ArrowRight;
              const inner = (
                <>
                  <span className="flex items-start justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-lg bg-muted text-foreground transition-colors duration-200 group-hover:bg-brand group-hover:text-ink">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <Arrow
                      className="h-5 w-5 text-muted-foreground transition-[color,translate] duration-300 ease-out-expo group-hover:translate-x-0.5 group-hover:text-foreground"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="mt-10 block text-xl font-semibold">{title}</span>
                  <span className="mt-1.5 block text-muted-foreground">{body}</span>
                </>
              );
              return (
                <li key={title} className="flex">
                  {external ? (
                    <a href={href} target="_blank" rel="noreferrer" className={`${card} w-full`}>
                      {inner}
                    </a>
                  ) : (
                    <Link href={href} className={`${card} w-full`}>
                      {inner}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

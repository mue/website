'use client';

import { nudgeStyles } from '@mue/ui/motion-styles';
import { cn } from '@/app/lib/utils';
import * as React from 'react';
import Link from 'next/link';

import {
  ArrowUpRight,
  Check,
  Image as ImageIcon,
  Quote as QuoteIcon,
  ShieldCheck,
} from 'lucide-react';

import {
  MueAuthorCard,
  MuePhotoInfo,
  MueSwitch,
} from '@/app/[locale]/(site)/_components/home/MueWidgets';
import { Button } from '@/app/components/ui/Button';
import { FadeImage } from '@/app/components/ui/FadeImage';
import { Skeleton } from '@/app/components/ui/Skeleton';
import { COVER_PHOTOS } from '@/app/lib/cover-photos';
import type { HomeQuote } from '@/app/server/api/home-cover';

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

const CHESHIRE_MAP =
  'M26.3,58.5L16.5,63.9L8.6,62.5L13.1,53.0L10.2,43.5L17.8,36.1L22.0,31.6L26.6,31.2L32.6,37.1L29.6,43.7L30.5,50.3L26.3,58.5ZM47.4,-4.1L41.4,7.3L47.1,5.9L53.2,5.9L51.7,14.3L46.7,23.3L52.5,23.9L57.9,36.5L61.7,38.0L65.1,48.7L66.7,52.4L73.4,54.2L72.7,60.0L69.9,62.6L72.1,67.2L67.1,71.9L59.7,71.8L50.2,74.2L47.6,72.5L44.0,76.6L38.8,75.6L34.9,78.9L32.0,77.2L40.1,68.0L45.1,66.0L36.4,64.5L34.8,61.0L40.6,58.2L37.6,53.2L38.6,47.2L46.9,48.0L47.7,42.6L43.9,36.6L37.1,34.9L35.8,32.3L37.8,27.9L36.0,25.2L33.0,29.8L32.7,20.3L29.9,15.2L31.9,4.5L36.2,-4.0L40.7,-3.2L47.4,-4.1ZM105.0,-5.0L105.0,105.0L52.9,105.0L51.7,103.2L47.6,99.0L39.1,95.9L38.5,89.8L45.7,87.9L55.1,90.1L53.3,80.5L58.6,84.1L71.5,77.4L73.2,70.3L78.0,68.5L82.5,66.7L85.3,64.3L90.2,50.9L97.8,47.0L102.4,47.3L103.5,45.3L105.0,45.1L105.0,1.2L103.2,1.8L95.5,-3.6L95.3,-5.0Z';

export function BackgroundsPlate() {
  const photo = COVER_PHOTOS[1];
  return (
    <Feature
      icon={ImageIcon}
      title="Beautiful backgrounds that inspire"
      description="Use our own photo library, add your own pictures and videos, or find community packs in the marketplace."
      bullets={[
        'Hand-picked selection from our in-house photography team',
        'Community submitted packs available in the Marketplace',
      ]}
      link={
        <Button variant="outline" asChild>
          <Link href="/showcase?view=photography">
            Meet the photographers <ArrowUpRight className={cn('h-4 w-4', nudgeStyles.out)} />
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

export function QuotesPlate({ quote }: { quote: Promise<HomeQuote> }) {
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
          <Link href={'/marketplace?type=quote_packs' as any}>
            Browse quote packs <ArrowUpRight className={cn('h-4 w-4', nudgeStyles.out)} />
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

export function PrivacyPlate() {
  const photo = COVER_PHOTOS[4];
  return (
    <Feature
      icon={ShieldCheck}
      title="Keeping your data secure"
      description="Mue is open source, with no accounts and no analytics in the extension. Your settings, notes and tasks stay in your browser."
      bullets={[
        'No account to create',
        'Every service it contacts is listed in the privacy policy',
      ]}
      link={
        <Button variant="outline" asChild>
          <a href="https://github.com/mue/mue" target="_blank" rel="noreferrer">
            Read the code <ArrowUpRight className={cn('h-4 w-4', nudgeStyles.out)} />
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
          <div className="flex h-full items-center justify-center p-5 sm:p-8">
            <div className="w-full max-w-md rounded-xl bg-white p-6 text-left text-black shadow-[0_0_0_1px_rgb(0_0_0/10%)] dark:bg-[#0a0a0a] dark:text-white dark:shadow-[0_0_0_1px_rgb(255_255_255/10%)]">
              <p className="text-2xl font-semibold">Advanced</p>
              <div className="mt-4 flex flex-col divide-y divide-black/10 dark:divide-white/10">
                {[
                  {
                    label: 'Offline mode',
                    subtitle: 'When enabled, all requests to online services will be disabled.',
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

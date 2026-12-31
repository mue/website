'use client';

import { nudgeStyles } from '@mue/ui/motion-styles';
import { cn } from '@/app/lib/utils';
import { FadeImage } from '@/app/components/ui/FadeImage';
import Link from '@/app/components/Link';

import { ArrowRight } from 'lucide-react';

import { ChromeIcon, EdgeIcon, FirefoxIcon, NaverIcon } from '@/app/components/BrandIcons';
import { Button } from '@/app/components/ui/Button';
import { Cover } from '@/app/[locale]/(site)/_components/home/Cover';
import { COVER_PHOTOS } from '@/app/lib/cover-photos';
import type { HomeCover, HomeQuote } from '@/app/server/api/home-cover';
import {
  BackgroundsPlate,
  PrivacyPlate,
  QuotesPlate,
} from '@/app/[locale]/(site)/_components/home/Features';
import { InAction } from '@/app/[locale]/(site)/_components/home/InAction';
import { Questions } from '@/app/[locale]/(site)/_components/home/Questions';
import { Community } from '@/app/[locale]/(site)/_components/home/Community';
import Logo from '@/app/components/Logo';
import { SoftwareApplicationJsonLd } from '@/app/components/JsonLd';
import { BROWSER_STORE_URLS } from '@/app/lib/constants/browser-links';
import type { ShowcaseItem } from '@/app/lib/showcase';
import { useI18n } from '@/app/lib/i18n/client';
import { htmlLang } from '@/app/lib/i18n/locales';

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
  const { t } = useI18n();

  const many = (value: number) =>
    t('home.stats.more_than', {
      value: new Intl.NumberFormat(htmlLang(t.locale), {
        notation: value < 1e6 ? 'standard' : 'compact',
      }).format(value),
    });

  const stats = [
    { value: '2018', label: t('home.stats.since') },
    { value: many(5000), label: t('home.stats.users'), shortLabel: t('home.stats.users_short') },
    { value: many(10_000_000), label: t('home.stats.tabs') },
  ];

  return (
    <div className="relative">
      <SoftwareApplicationJsonLd />

      <Cover cover={cover} quote={quote} />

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
            <p className="text-sm text-muted-foreground">{t('home.stats.available')}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {browsers.map(({ name, Icon, url }) => (
                <li key={name}>
                  <Button variant="outline" asChild>
                    <a href={url} target="_blank" rel="noreferrer">
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {name}
                    </a>
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
          <header className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-[2.5rem] sm:text-6xl">{t('home.features.title')}</h2>
            <p className="mt-5 text-lg text-muted-foreground">{t('home.features.description')}</p>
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

      <Questions />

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
            <span className="whitespace-nowrap">{t('home.closing.modifiable')}</span>{' '}
            <span className="whitespace-nowrap">{t('home.closing.user_centric')}</span>{' '}
            <span className="whitespace-nowrap">{t('home.closing.experience')}</span>
          </h2>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button size="lg" asChild>
              <Link href="/download">
                {t('home.closing.start')}{' '}
                <ArrowRight className={cn('h-4 w-4', nudgeStyles.forward)} />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 text-white ring-white/30 backdrop-blur-md hover:bg-white/20"
              asChild
            >
              <Link href="/demo">{t('home.closing.try')}</Link>
            </Button>
          </div>
          <p className="mt-5 text-sm text-white/70">{t('home.closing.free')}</p>
        </div>
      </section>
    </div>
  );
}

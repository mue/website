import { nudgeStyles } from '@mue/ui/motion-styles';
import { cn } from '@/app/lib/utils';
import { ArrowUpRight, Heart, Puzzle, Share2, Star } from 'lucide-react';

import { AlipayIcon, GitHubSponsorsIcon } from '@/app/components/BrandIcons';
import { CopyButton } from '@/app/components/ui/CopyButton';

import { ContactCard } from '@/app/[locale]/(site)/_components/contact/ContactCard';

import { SPONSORS_URL, type Wallet, isPlaceholder, wallets } from './wallets';
import { localizedMetadata } from '@/app/lib/i18n/metadata';
import { getI18n } from '@/app/lib/i18n/server';
import { T } from '@/app/lib/i18n/client';

const DISCORD_URL = 'https://discord.gg/zv8C9F8';
const EMAIL_URL = 'mailto:hello@muetab.com';

const otherWays = [
  { id: 'star', href: 'https://github.com/mue/mue', icon: Star, external: true },
  { id: 'make', href: '/marketplace/create', icon: Puzzle },
  { id: 'tell', href: '/share', icon: Share2 },
] as const;

const sectionClass = 'grid gap-8 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16';

export function generateMetadata() {
  return localizedMetadata('/donate', (t) => ({
    title: t('donate.meta.title'),
    description: t('donate.meta.description'),
  }));
}

function WalletRow({ wallet }: { wallet: Wallet }) {
  const Icon = wallet.icon;
  const headingId = `wallet-${wallet.ticker.toLowerCase()}`;

  return (
    <li
      aria-labelledby={headingId}
      className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-4 rounded-xl bg-muted/50 p-4 sm:p-5"
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-background ring-1 ring-border/70">
        <Icon
          className="size-5"
          style={wallet.colour ? { color: wallet.colour } : undefined}
          aria-hidden="true"
        />
      </span>

      <div className="min-w-0">
        <p className="flex flex-wrap items-baseline gap-x-2">
          <span id={headingId} className="font-semibold text-foreground">
            {wallet.coin}
          </span>
          {isPlaceholder(wallet) && (
            <span className="font-caption rounded-md bg-yellow-500/15 px-1.5 text-xs text-yellow-700 dark:text-yellow-300">
              <T id="donate.placeholder" />
            </span>
          )}
        </p>
        <p className="mt-2 select-all break-all font-mono text-sm text-foreground">
          {wallet.address}
        </p>
      </div>

      <CopyButton text={wallet.address} className="-mr-1 -mt-1" />
    </li>
  );
}

export default async function DonatePage() {
  const { t, href: localized } = await getI18n();

  return (
    <div className="mx-auto w-full max-w-6xl px-6 pb-24 pt-16 sm:pt-24 lg:px-12">
      <header>
        <h1 className="font-display text-balance text-[2.75rem] text-foreground sm:text-6xl lg:text-7xl">
          {t('donate.title')}
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
          {t('donate.description')}
        </p>
      </header>

      <section aria-labelledby="sponsors-heading" className={cn(sectionClass, 'mt-14 sm:mt-16')}>
        <div>
          <h2 id="sponsors-heading" className="font-display text-3xl sm:text-4xl">
            {t('donate.sponsor.title')}
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            {t('donate.sponsor.description')}
          </p>
        </div>

        <a
          href={SPONSORS_URL}
          target="_blank"
          rel="noreferrer"
          className="animate-fade-up group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-4 self-start rounded-xl bg-brand p-4 text-ink transition-colors hover:bg-[color-mix(in_srgb,var(--brand)_90%,var(--ink))] sm:p-5"
        >
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-ink/10">
            <GitHubSponsorsIcon className="size-5" aria-hidden="true" />
          </span>

          <div className="min-w-0">
            <p className="font-semibold">GitHub Sponsors</p>
            <p className="mt-1 truncate font-mono text-sm text-ink/75">github.com/sponsors/mue</p>
          </div>

          <span className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-ink px-3.5 text-sm font-medium text-white">
            <Heart className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">{t('donate.sponsor.button')}</span>
            <ArrowUpRight className={cn('size-4', nudgeStyles.out)} aria-hidden="true" />
          </span>
        </a>
      </section>

      {wallets.length > 0 && (
        <section
          aria-labelledby="crypto-heading"
          className={cn(sectionClass, 'mt-14 border-t border-border pt-12 sm:mt-16 sm:pt-14')}
        >
          <div>
            <h2 id="crypto-heading" className="font-display text-3xl sm:text-4xl">
              {t('donate.crypto')}
            </h2>
          </div>

          <ul className="space-y-2">
            {wallets.map((wallet) => (
              <WalletRow key={wallet.ticker} wallet={wallet} />
            ))}
          </ul>
        </section>
      )}

      <section
        aria-labelledby="alipay-heading"
        className={cn(sectionClass, 'mt-14 border-t border-border pt-12 sm:mt-16 sm:pt-14')}
      >
        <h2 id="alipay-heading" className="font-display text-3xl sm:text-4xl">
          Alipay
        </h2>

        <div className="flex items-center gap-4 self-start rounded-xl bg-muted/50 p-4 sm:p-5">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-background ring-1 ring-border/70">
            <AlipayIcon className="size-5" style={{ color: '#1677FF' }} aria-hidden="true" />
          </span>

          <p className="text-pretty text-foreground">
            <T
              id="donate.alipay.description"
              values={{
                discord: (
                  <a
                    href={DISCORD_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
                  >
                    Discord
                  </a>
                ),
                email: (
                  <a
                    href={EMAIL_URL}
                    className="font-medium underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
                  >
                    {t('donate.alipay.email')}
                  </a>
                ),
              }}
            />
          </p>
        </div>
      </section>

      <section
        aria-labelledby="other-heading"
        className={cn(sectionClass, 'mt-14 border-t border-border pt-12 sm:mt-16 sm:pt-14')}
      >
        <h2 id="other-heading" className="font-display text-3xl sm:text-4xl">
          {t('donate.other.title')}
        </h2>
        <ul className="grid gap-2 sm:grid-cols-3 [&>li>a]:h-full">
          {otherWays.map(({ id, href, ...way }) => (
            <ContactCard
              key={id}
              href={localized(href)}
              title={t(`donate.other.${id}.title`)}
              description={t(`donate.other.${id}.description`)}
              {...way}
            />
          ))}
        </ul>
      </section>
    </div>
  );
}

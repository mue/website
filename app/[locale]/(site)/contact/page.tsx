import { nudgeStyles } from '@mue/ui/motion-styles';
import { cn } from '@/app/lib/utils';
import Link from '@/app/components/Link';

import { ArrowRight, ArrowUpRight, BookOpen, Mail, Search } from 'lucide-react';

import { DiscordIcon, GitHubIcon, XIcon } from '@/app/components/BrandIcons';
import { Button } from '@/app/components/ui/Button';

import { ContactCard } from '@/app/[locale]/(site)/_components/contact/ContactCard';
import { localizedMetadata } from '@/app/lib/i18n/metadata';
import { getI18n } from '@/app/lib/i18n/server';

const DISCORD_URL = 'https://discord.gg/zv8C9F8';

const otherMethods = [
  {
    id: 'github',
    href: 'https://github.com/mue/mue/issues',
    icon: GitHubIcon,
    handle: 'github.com/mue',
    external: true,
  },
  {
    id: 'email',
    href: 'mailto:hello@muetab.com',
    icon: Mail,
    handle: 'hello@muetab.com',
    external: false,
  },
  {
    id: 'x',
    href: 'https://x.com/getmue',
    icon: XIcon,
    handle: '@getmue',
    external: true,
  },
] as const;

export function generateMetadata() {
  return localizedMetadata('/contact', (t) => ({
    title: t('contact.meta.title'),
    description: t('contact.meta.description'),
  }));
}

export default async function ContactPage() {
  const { t } = await getI18n();

  return (
    <div className="mx-auto w-full max-w-6xl px-6 pb-24 pt-16 sm:pt-24 lg:px-12">
      <header>
        <h1 className="font-display text-balance text-[2.75rem] text-foreground sm:text-6xl lg:text-7xl">
          {t('contact.title')}
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
          {t('contact.description')}
        </p>
      </header>

      <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-14">
        <section
          aria-labelledby="discord-heading"
          className="animate-fade-up @container flex flex-col rounded-xl bg-brand p-7 text-ink sm:p-10"
        >
          <div className="flex items-center gap-3">
            <DiscordIcon className="h-7 w-7 shrink-0" aria-hidden="true" />
            <h2 id="discord-heading" className="font-caption text-base">
              {t('contact.discord.title')}
            </h2>
          </div>

          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noreferrer"
            className="font-display mt-10 block text-[clamp(2.25rem,13cqw,5rem)] no-underline decoration-2 hover:underline sm:mt-14"
          >
            <span className="block">discord.gg/</span>
            <span className="block">zv8C9F8</span>
          </a>

          <p className="mt-6 max-w-lg text-lg text-ink/80">{t('contact.discord.description')}</p>

          <div className="mt-10 sm:mt-auto sm:pt-12">
            <Button
              size="lg"
              className="bg-ink text-white hover:bg-[color-mix(in_srgb,var(--ink)_80%,white)]"
              asChild
            >
              <a href={DISCORD_URL} target="_blank" rel="noreferrer">
                {t('contact.discord.join')}
                <ArrowRight className={cn('h-4 w-4', nudgeStyles.forward)} />
              </a>
            </Button>
          </div>
        </section>

        <aside aria-labelledby="other-heading">
          <h2 id="other-heading" className="text-lg font-bold text-foreground">
            {t('contact.other')}
          </h2>
          <ul className="mt-4 space-y-2">
            {otherMethods.map(({ id, ...method }) => (
              <ContactCard
                key={id}
                title={t(`contact.methods.${id}.title`)}
                description={t(`contact.methods.${id}.description`)}
                {...method}
              />
            ))}
          </ul>
        </aside>
      </div>

      <section
        aria-labelledby="before-heading"
        className="mt-20 grid gap-8 border-t border-border pt-12 sm:mt-24 sm:pt-14 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16"
      >
        <div>
          <h2 id="before-heading" className="font-display text-3xl sm:text-4xl">
            {t('contact.before.title')}
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            {t('contact.before.description')}
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          <li>
            <Link
              href="/docs"
              className="group flex h-full flex-col rounded-xl bg-muted/50 p-6 transition-colors hover:bg-muted"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-background text-muted-foreground ring-1 ring-border/70 transition-colors group-hover:text-brand-ink">
                  <BookOpen className="size-5" aria-hidden="true" />
                </span>
                <ArrowRight
                  className={cn(
                    'mt-1 size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-brand-ink',
                    nudgeStyles.forward,
                  )}
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-5 font-semibold text-foreground">{t('contact.docs.title')}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                {t('contact.docs.description')}
              </p>

              <span className="font-caption mt-auto pt-5 text-sm text-brand-ink">
                {t('contact.docs.browse')}
              </span>
            </Link>
          </li>

          <li>
            <a
              href="https://github.com/mue/mue/issues"
              target="_blank"
              rel="noreferrer"
              className="group flex h-full flex-col rounded-xl bg-muted/50 p-6 transition-colors hover:bg-muted"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-background text-muted-foreground ring-1 ring-border/70 transition-colors group-hover:text-brand-ink">
                  <Search className="size-5" aria-hidden="true" />
                </span>
                <ArrowUpRight
                  className={cn(
                    'mt-1 size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-brand-ink',
                    nudgeStyles.out,
                  )}
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-5 font-semibold text-foreground">{t('contact.issues.title')}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                {t('contact.issues.description')}
              </p>

              <span className="font-caption mt-auto pt-5 text-sm text-brand-ink">
                {t('contact.issues.search')}
              </span>
            </a>
          </li>
        </ul>
      </section>
    </div>
  );
}

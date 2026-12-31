'use client';

import { nudgeStyles } from '@mue/ui/motion-styles';
import { cn } from '@/app/lib/utils';
import Link from '@/app/components/Link';

import { ArrowRight, ArrowUpRight, CircleDot, Heart, Languages } from 'lucide-react';

import { DiscordIcon, GitHubIcon } from '@/app/components/BrandIcons';
import { Button } from '@/app/components/ui/Button';
import { useI18n } from '@/app/lib/i18n/client';
import { htmlLang } from '@/app/lib/i18n/locales';

const waysIn = [
  {
    Icon: GitHubIcon,
    id: 'code',
    href: 'https://github.com/mue/mue',
  },
  {
    Icon: CircleDot,
    id: 'issues',
    href: 'https://github.com/mue/mue/issues',
  },
  {
    Icon: DiscordIcon,
    id: 'share',
    href: 'https://discord.gg/zv8C9F8',
  },
  {
    Icon: Languages,
    id: 'translate',
    href: '/docs/translations',
  },
] as const;

const colophon = [
  { id: 'since', value: 2018 },
  { id: 'collaborators', value: 50 },
  { id: 'stars', value: 700 },
  { id: 'forks', value: 70 },
  { id: 'users', value: 5000 },
  { id: 'tabs', value: 10_000_000 },
] as const;

export function Community() {
  const { t } = useI18n();

  const figure = (id: string, value: number) => {
    if (id === 'since') return String(value);

    const notation = value < 1e6 ? 'standard' : 'compact';

    return t('home.stats.more_than', {
      value: new Intl.NumberFormat(htmlLang(t.locale), { notation }).format(value),
    });
  };

  const card =
    'group relative flex flex-col rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:bg-muted sm:p-7';

  return (
    <section className="py-28 sm:py-36">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
        <h2 className="font-display text-[3.25rem] leading-[0.95] text-balance sm:text-7xl lg:text-[5.5rem]">
          {t('home.community.title')}
        </h2>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
          {t('home.community.description')}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button variant="outline" asChild>
            <Link href="/about">
              {t('home.community.story')}{' '}
              <ArrowRight className={cn('h-4 w-4', nudgeStyles.forward)} />
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/donate">
              <Heart className="h-4 w-4" aria-hidden="true" />
              {t('home.community.donate')}
            </Link>
          </Button>
        </div>

        <div className="mt-14 grid gap-4 lg:mt-16 lg:grid-cols-12">
          <div className="flex flex-col rounded-xl bg-brand p-7 text-ink sm:p-9 lg:col-span-5">
            <p className="font-display text-2xl sm:text-3xl">{t('home.community.so_far')}</p>
            <dl className="mt-8 grid flex-1 grid-cols-2 content-center gap-x-6 gap-y-7">
              {colophon.map(({ id, value }) => (
                <div key={id} className="flex flex-col-reverse">
                  <dt className="mt-1 text-sm text-ink/75">{t(`home.community.facts.${id}`)}</dt>
                  <dd className="tabular font-display text-4xl sm:text-5xl">{figure(id, value)}</dd>
                </div>
              ))}
            </dl>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {waysIn.map(({ Icon, id, href }) => {
              const external = href.startsWith('http');
              const Arrow = external ? ArrowUpRight : ArrowRight;
              const inner = (
                <>
                  <span className="flex items-start justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-lg bg-muted text-foreground transition-colors duration-200 group-hover:bg-brand group-hover:text-ink">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <Arrow
                      className={cn(
                        'h-5 w-5 text-muted-foreground group-hover:text-foreground',
                        nudgeStyles[external ? 'out' : 'forward'],
                      )}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="mt-10 block text-xl font-semibold">
                    {t(`home.community.ways.${id}.title`)}
                  </span>
                  <span className="mt-1.5 block text-muted-foreground">
                    {t(`home.community.ways.${id}.body`)}
                  </span>
                </>
              );

              return (
                <li key={id} className="flex">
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

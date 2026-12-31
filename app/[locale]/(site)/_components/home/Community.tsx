import { nudgeStyles } from '@mue/ui/motion-styles';
import { cn } from '@/app/lib/utils';
import Link from 'next/link';

import { ArrowRight, ArrowUpRight, CircleDot, Heart, Languages } from 'lucide-react';

import { DiscordIcon, GitHubIcon } from '@/app/components/BrandIcons';
import { Button } from '@/app/components/ui/Button';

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

export function Community() {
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

        <div className="mt-8 flex flex-wrap gap-3">
          <Button variant="outline" asChild>
            <Link href="/about">
              Read our story <ArrowRight className={cn('h-4 w-4', nudgeStyles.forward)} />
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/donate">
              <Heart className="h-4 w-4" aria-hidden="true" />
              Donate
            </Link>
          </Button>
        </div>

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
                      className={cn(
                        'h-5 w-5 text-muted-foreground group-hover:text-foreground',
                        nudgeStyles[external ? 'out' : 'forward'],
                      )}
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

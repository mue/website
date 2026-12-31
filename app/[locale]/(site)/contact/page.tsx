import { nudgeStyles } from '@mue/ui/motion-styles';
import { cn } from '@/app/lib/utils';
import type { Metadata } from 'next';
import Link from 'next/link';

import { ArrowRight, ArrowUpRight, BookOpen, Mail, Search } from 'lucide-react';

import { DiscordIcon, GitHubIcon, XIcon } from '@/app/components/BrandIcons';
import { Button } from '@/app/components/ui/Button';

import { ContactCard } from '@/app/[locale]/(site)/_components/contact/ContactCard';

const DISCORD_URL = 'https://discord.gg/zv8C9F8';

const otherMethods = [
  {
    href: 'https://github.com/mue/mue/issues',
    icon: GitHubIcon,
    title: 'GitHub Issues',
    description: 'Report bugs, request features, or see what others have reported.',
    handle: 'github.com/mue',
    external: true,
  },
  {
    href: 'mailto:hello@muetab.com',
    icon: Mail,
    title: 'Email',
    description: 'General inquiries, partnerships, or security issues.',
    handle: 'hello@muetab.com',
    external: false,
  },
  {
    href: 'https://x.com/getmue',
    icon: XIcon,
    title: 'X',
    description: 'Updates, tips, and news about Mue.',
    handle: '@getmue',
    external: true,
  },
];

export const metadata: Metadata = {
  alternates: { canonical: '/contact' },
  title: 'Contact | Mue',
  description:
    'Get help with Mue, report a problem or ask a question. Write to us, or find the people who make it on GitHub and Discord.',
};

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 pb-24 pt-16 sm:pt-24 lg:px-12">
      <header>
        <h1 className="font-display text-balance text-[2.75rem] text-foreground sm:text-6xl lg:text-7xl">
          Get in touch with us
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
          Need support? Have feedback or suggestions? We&apos;d love to hear from you!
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
              Discord Server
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

          <p className="mt-6 max-w-lg text-lg text-ink/80">
            Real-time support and community discussions with the Mue team. The community can usually
            help faster than email.
          </p>

          <div className="mt-10 sm:mt-auto sm:pt-12">
            <Button
              size="lg"
              className="bg-ink text-white hover:bg-[color-mix(in_srgb,var(--ink)_80%,white)]"
              asChild
            >
              <a href={DISCORD_URL} target="_blank" rel="noreferrer">
                Join the Discord
                <ArrowRight className={cn('h-4 w-4', nudgeStyles.forward)} />
              </a>
            </Button>
          </div>
        </section>

        <aside aria-labelledby="other-heading">
          <h2 id="other-heading" className="text-lg font-bold text-foreground">
            Other ways to reach us
          </h2>
          <ul className="mt-4 space-y-2">
            {otherMethods.map((method) => (
              <ContactCard key={method.title} {...method} />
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
            Before reaching out
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            You might find what you need right away without waiting for a reply.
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

              <h3 className="mt-5 font-semibold text-foreground">Read the documentation</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Check our guides and answers to the most common questions about Mue.
              </p>

              <span className="font-caption mt-auto pt-5 text-sm text-brand-ink">Browse docs</span>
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

              <h3 className="mt-5 font-semibold text-foreground">Search GitHub Issues</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                See if your bug or feature request has already been reported or discussed.
              </p>

              <span className="font-caption mt-auto pt-5 text-sm text-brand-ink">
                Search open issues
              </span>
            </a>
          </li>
        </ul>
      </section>
    </div>
  );
}

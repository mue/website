import { nudgeStyles } from '@mue/ui/motion-styles';
import { cn } from '@/app/lib/utils';
import type { Metadata } from 'next';
import Link from 'next/link';

import { ArrowRight } from 'lucide-react';

import { DiscordIcon, GitHubIcon } from '@/app/components/BrandIcons';
import { ContactCard } from '@/app/[locale]/(site)/_components/contact/ContactCard';
import { Button } from '@/app/components/ui/Button';
import { TallyEmbed } from '@/app/[locale]/(site)/uninstall/_components/TallyEmbed';

export const metadata: Metadata = {
  alternates: { canonical: '/uninstall' },
  title: 'Uninstall Survey | Mue',
  description: 'Help us improve Mue by sharing your feedback',
  robots: { index: false, follow: false },
};

const feedbackChannels = [
  {
    href: 'https://github.com/mue/mue/issues',
    icon: GitHubIcon,
    title: 'GitHub Issues',
    description: 'Report a bug or request a feature, and follow it as it gets fixed.',
    handle: 'github.com/mue',
    external: true,
  },
  {
    href: 'https://discord.gg/zv8C9F8',
    icon: DiscordIcon,
    title: 'Discord',
    description: 'Talk it through with the Mue team and community.',
    handle: 'discord.gg/zv8C9F8',
    external: true,
  },
];

export default function UninstallPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 pb-24 pt-16 sm:pt-24">
      <header>
        <h1 className="font-display text-balance text-[2.75rem] text-foreground sm:text-6xl">
          Successfully Uninstalled
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
          We&apos;re sorry to see you go. Please take a moment to share your feedback below so we
          can continue to improve Mue for everyone.
        </p>
      </header>

      <section
        aria-label="Uninstall survey"
        className="animate-fade-up mt-12 rounded-xl bg-[#151515] px-1.5 py-5 shadow-[0_0_0_1px_#2e2e2e,0_24px_48px_-28px_rgb(0_0_0/45%)] sm:px-9 sm:py-9"
      >
        <TallyEmbed
          src="https://tally.so/embed/nPpGd1?hideTitle=1&transparentBackground=1&dynamicHeight=1&originPage=%2Funinstall"
          title="Thank you for using Mue."
        />
      </section>

      <div className="mt-20 grid gap-14 border-t border-border pt-14 sm:grid-cols-2 sm:gap-10">
        <section aria-labelledby="reinstall-heading">
          <h2 id="reinstall-heading" className="font-display text-3xl">
            Changed your mind?
          </h2>
          <p className="mt-4 text-muted-foreground">
            Mue is always improving. If you&apos;d like to give it another shot, you can reinstall
            it in seconds.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button asChild>
              <Link href="/download">
                Reinstall Mue
                <ArrowRight className={cn('h-4 w-4', nudgeStyles.forward)} />
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/blog">Read what&apos;s new</Link>
            </Button>
          </div>
        </section>

        <section aria-labelledby="feedback-heading">
          <h2 id="feedback-heading" className="text-lg font-bold text-foreground">
            Other ways to give feedback
          </h2>
          <ul className="mt-4 space-y-2">
            {feedbackChannels.map((channel) => (
              <ContactCard key={channel.title} {...channel} />
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

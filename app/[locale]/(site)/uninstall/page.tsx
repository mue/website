import { nudgeStyles } from '@mue/ui/motion-styles';
import { cn } from '@/app/lib/utils';
import Link from '@/app/components/Link';

import { ArrowRight } from 'lucide-react';

import { DiscordIcon, GitHubIcon } from '@/app/components/BrandIcons';
import { ContactCard } from '@/app/[locale]/(site)/_components/contact/ContactCard';
import { Button } from '@/app/components/ui/Button';
import { TallyEmbed } from '@/app/[locale]/(site)/uninstall/_components/TallyEmbed';
import { localizedMetadata } from '@/app/lib/i18n/metadata';
import { getI18n } from '@/app/lib/i18n/server';

export function generateMetadata() {
  return localizedMetadata('/uninstall', (t) => ({
    title: t('uninstall.meta.title'),
    description: t('uninstall.meta.description'),
    robots: { index: false, follow: false },
  }));
}

const feedbackChannels = [
  {
    id: 'github',
    href: 'https://github.com/mue/mue/issues',
    icon: GitHubIcon,
    title: 'GitHub Issues',
    handle: 'github.com/mue',
    external: true,
  },
  {
    id: 'discord',
    href: 'https://discord.gg/zv8C9F8',
    icon: DiscordIcon,
    title: 'Discord',
    handle: 'discord.gg/zv8C9F8',
    external: true,
  },
] as const;

export default async function UninstallPage() {
  const { t } = await getI18n();

  return (
    <div className="mx-auto w-full max-w-3xl px-6 pb-24 pt-16 sm:pt-24">
      <header>
        <h1 className="font-display text-balance text-[2.75rem] text-foreground sm:text-6xl">
          {t('uninstall.title')}
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
          {t('uninstall.description')}
        </p>
      </header>

      <section
        aria-label={t('uninstall.survey')}
        className="animate-fade-up mt-12 rounded-xl bg-[#151515] px-1.5 py-5 shadow-[0_0_0_1px_#2e2e2e,0_24px_48px_-28px_rgb(0_0_0/45%)] sm:px-9 sm:py-9"
      >
        <TallyEmbed
          src="https://tally.so/embed/nPpGd1?hideTitle=1&transparentBackground=1&dynamicHeight=1&originPage=%2Funinstall"
          title={t('uninstall.thanks')}
        />
      </section>

      <div className="mt-20 grid gap-14 border-t border-border pt-14 sm:grid-cols-2 sm:gap-10">
        <section aria-labelledby="reinstall-heading">
          <h2 id="reinstall-heading" className="font-display text-3xl">
            {t('uninstall.changed.title')}
          </h2>
          <p className="mt-4 text-muted-foreground">{t('uninstall.changed.description')}</p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button asChild>
              <Link href="/download">
                {t('uninstall.changed.reinstall')}
                <ArrowRight className={cn('h-4 w-4', nudgeStyles.forward)} />
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/blog">{t('uninstall.changed.news')}</Link>
            </Button>
          </div>
        </section>

        <section aria-labelledby="feedback-heading">
          <h2 id="feedback-heading" className="text-lg font-bold text-foreground">
            {t('uninstall.feedback.title')}
          </h2>
          <ul className="mt-4 space-y-2">
            {feedbackChannels.map(({ id, ...channel }) => (
              <ContactCard key={id} description={t(`uninstall.feedback.${id}`)} {...channel} />
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

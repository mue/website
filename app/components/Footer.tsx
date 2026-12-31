'use client';

import { useEffect, useState } from 'react';

import Link from '@/app/components/Link';

import Logo from './Logo';

import { ThemeToggle } from './ThemeToggle';
import { GitHubIcon, XIcon } from '@/app/components/BrandIcons';
import { T, useI18n } from '@/app/lib/i18n/client';
import { LanguagePicker } from './LanguagePicker';

const footerLinks = {
  product: [
    { id: 'about', href: '/about' },
    { id: 'download', href: '/download' },
    { id: 'desktop', href: '/desktop' },
    { id: 'demo', href: '/demo' },
    { id: 'marketplace', href: '/marketplace' },
    { id: 'compare', href: '/compare' },
  ],
  resources: [
    { id: 'documentation', href: '/docs' },
    { id: 'api', href: '/docs/api/introduction' },
    { id: 'faq', href: '/docs/faq' },
    { id: 'changelog', href: '/blog/changelog' },
    { id: 'github', href: 'https://github.com/mue/mue' },
  ],
  community: [
    { id: 'discord', href: 'https://discord.gg/zv8C9F8' },
    { id: 'showcase', href: '/showcase' },
    { id: 'blog', href: '/blog' },
    { id: 'contribute', href: '/marketplace/create' },
    { id: 'contact', href: '/contact' },
    { id: 'donate', href: '/donate' },
  ],
  legal: [
    { id: 'privacy', href: '/privacy' },
    { id: 'license', href: '/license' },
    { id: 'dmca', href: '/dmca' },
    { id: 'branding', href: '/branding' },
  ],
} as const;

const headings = Object.keys(footerLinks) as (keyof typeof footerLinks)[];

type SystemStatus = 'operational' | 'degraded' | 'loading';

export default function Footer() {
  const { t } = useI18n();
  const [systemStatus, setSystemStatus] = useState<SystemStatus>('loading');

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const response = await fetch(
          'https://raw.githubusercontent.com/mue/status/master/history/summary.json',
        );

        const data = await response.json();

        const allUp = data.every((service: { status: string }) => service.status === 'up');
        setSystemStatus(allUp ? 'operational' : 'degraded');
      } catch {
        setSystemStatus('degraded');
      }
    };

    fetchStatus();
  }, []);

  const statusConfig = {
    operational: { text: t('footer.status.operational'), dotColor: 'bg-emerald-500' },
    degraded: { text: t('footer.status.degraded'), dotColor: 'bg-yellow-500' },
    loading: { text: t('footer.status.loading'), dotColor: 'bg-gray-500' },
  };

  const status = statusConfig[systemStatus];

  const iconLink =
    'flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-card text-muted-foreground shadow-[0_0_0_1px_var(--border)] transition-[background-color,color,transform] hover:bg-secondary hover:text-foreground active:scale-[0.97]';

  return (
    <footer className="border-t border-border bg-background">
      <div className="px-6 py-14 lg:px-12">
        <div className="mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-[1fr_2fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3" aria-label={t('common.home')}>
              <Logo className="h-10 w-10" />
              <span className="font-display text-2xl" aria-hidden="true">
                Mue
              </span>
            </Link>

            <p className="mt-4 max-w-xs text-[0.9375rem] leading-relaxed text-muted-foreground">
              {t('footer.tagline')}
            </p>

            <a
              href="https://status.muetab.com"
              target="_blank"
              rel="noreferrer noopener"
              className="mt-5 inline-flex h-8 cursor-pointer items-center gap-2 rounded-lg bg-card px-3 text-xs font-medium text-muted-foreground shadow-[0_0_0_1px_var(--border)] transition-colors hover:text-foreground"
            >
              <span className={`inline-flex h-2 w-2 rounded-full ${status.dotColor}`} />
              <span>{status.text}</span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {headings.map((category) => (
              <div key={category}>
                <h3 className="text-sm font-semibold text-foreground">
                  {t(`footer.headings.${category}`)}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {footerLinks[category].map((link) => (
                    <li key={link.id}>
                      {link.href.startsWith('http') ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="cursor-pointer text-[0.9375rem] text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {t(`footer.links.${link.id}`)}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="cursor-pointer text-[0.9375rem] text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {t(`footer.links.${link.id}`)}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-12 flex w-full max-w-7xl flex-col gap-6 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p>{t('footer.copyright', { year: String(new Date().getFullYear()) })}</p>
            <p>
              <T
                id="footer.licensed"
                values={{
                  license: (
                    <Link
                      href="/license"
                      className="cursor-pointer underline decoration-muted-foreground/50 underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground"
                    >
                      BSD-3-Clause
                    </Link>
                  ),
                }}
              />
            </p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="https://github.com/mue/mue"
              target="_blank"
              rel="noreferrer"
              className={iconLink}
            >
              <GitHubIcon className="h-4 w-4" />
              <span className="sr-only">GitHub</span>
            </a>
            <a href="https://x.com/getmue" target="_blank" rel="noreferrer" className={iconLink}>
              <XIcon className="h-4 w-4" />
              <span className="sr-only">{t('footer.x')}</span>
            </a>
            <LanguagePicker />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}

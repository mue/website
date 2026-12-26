'use client';

import { useEffect, useState } from 'react';

import Link from 'next/link';

import Logo from './Logo';

import { ThemeToggle } from './ThemeToggle';
import { GitHubIcon, XIcon } from '@/app/components/BrandIcons';

const footerLinks = {
  Product: [
    { name: 'About', href: '/about' },
    { name: 'Download', href: '/download' },
    { name: 'Desktop', href: '/desktop' },
    { name: 'Demo', href: '/demo' },
    { name: 'Marketplace', href: '/marketplace' },
    { name: 'Use cases', href: '/use-cases' },
    { name: 'Integrations', href: '/integrations' },
    { name: 'Pricing', href: '/pricing' },
  ],
  Resources: [
    { name: 'Guides', href: '/guides' },
    { name: 'Compare', href: '/compare' },
    { name: 'Alternatives', href: '/alternatives' },
    { name: 'Documentation', href: '/docs' },
    { name: 'API', href: '/docs/api/introduction' },
    { name: 'Design system', href: '/docs/design' },
    { name: 'FAQ', href: '/docs/faq' },
    { name: 'Status', href: 'https://status.muetab.com' },
    { name: 'Changelog', href: '/blog/changelog' },
    { name: 'GitHub', href: 'https://github.com/mue/mue' },
  ],
  Community: [
    { name: 'Join Discord', href: 'https://discord.gg/zv8C9F8' },
    { name: 'Showcase', href: '/showcase' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contribute Addon', href: '/marketplace/create' },
    { name: 'Contact', href: '/contact' },
  ],
  Legal: [
    { name: 'Privacy', href: '/privacy' },
    { name: 'License', href: '/license' },
    { name: 'DMCA', href: '/dmca' },
    { name: 'Branding', href: '/branding' },
  ],
};

type SystemStatus = 'operational' | 'degraded' | 'loading';

export default function Footer() {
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
    operational: { text: 'All systems are operational', dotColor: 'bg-emerald-500' },
    degraded: { text: 'Degraded performance', dotColor: 'bg-yellow-500' },
    loading: { text: 'Checking status...', dotColor: 'bg-gray-500' },
  };

  const status = statusConfig[systemStatus];

  const iconLink =
    'flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-card text-muted-foreground shadow-[0_0_0_1px_var(--border)] transition-[background-color,color,transform] hover:bg-secondary hover:text-foreground active:scale-[0.97]';

  return (
    <footer className="border-t border-border bg-background">
      <div className="px-6 py-14 lg:px-12">
        <div className="mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-[1fr_2fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3" aria-label="Mue home">
              <Logo className="h-10 w-10" />
              <span className="font-display text-2xl" aria-hidden="true">
                Mue
              </span>
            </Link>

            <p className="mt-4 max-w-xs text-[0.9375rem] leading-relaxed text-muted-foreground">
              A customisable new tab page. Free and open-source.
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
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h3 className="text-sm font-semibold text-foreground">{category}</h3>
                <ul className="mt-4 space-y-2.5">
                  {links.map((link) => (
                    <li key={link.name}>
                      {link.href.startsWith('http') ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="cursor-pointer text-[0.9375rem] text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {link.name}
                        </a>
                      ) : (
                        <Link
                          href={link.href as any}
                          className="cursor-pointer text-[0.9375rem] text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {link.name}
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
            <p>© 2019-{new Date().getFullYear()} The Mue Authors. © 2018-2019 David Ralph.</p>
            <p>
              Licensed under{' '}
              <Link
                href="/license"
                className="cursor-pointer underline decoration-muted-foreground/50 underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground"
              >
                BSD-3-Clause
              </Link>
              . All rights reserved.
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
              <span className="sr-only">X (formerly Twitter)</span>
            </a>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}

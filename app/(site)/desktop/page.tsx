import { nudgeStyles } from '@mue/ui/motion-styles';
import { cn } from '@/app/lib/utils';
import type { Metadata } from 'next';

import { ArrowUpRight, Download } from 'lucide-react';

import { DesktopPreview } from '@/app/(site)/desktop/_components/DesktopPreview';
import { GitHubIcon } from '@/app/components/BrandIcons';
import { Button } from '@/app/components/ui/Button';
import { DESKTOP_REPO_URL } from '@/app/lib/constants/apps';

export const metadata: Metadata = {
  alternates: { canonical: '/desktop' },
  title: 'Mue Desktop: a new wallpaper as often as you like | Mue',
  description:
    'A free, open-source tray app for Windows, macOS and Linux that sets your wallpaper to a new Mue photo every so often.',
};

const features = [
  {
    title: 'Changes on your schedule',
    description:
      'Pick anything from every 15 minutes to once a day, or change your wallpaper straight away from the tray.',
  },
  {
    title: 'Photos you like',
    description:
      'Choose from architecture, landscapes, plants and animals, in full quality or a smaller size to save data.',
  },
  {
    title: 'Out of the way',
    description:
      'Mue Desktop lives in your tray and can start when you log in. The next few photos are downloaded ahead of time.',
  },
];

const systems = [
  { name: 'Windows', versions: 'Windows 10 and 11, x64 and ARM64', format: '.exe installer' },
  { name: 'macOS', versions: 'Apple Silicon and Intel', format: '.dmg' },
  { name: 'Linux', versions: 'x64 and ARM64', format: '.deb or AppImage' },
];

export default function Page() {
  return (
    <div>
      <section className="border-b border-border">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-6 pt-16 pb-20 sm:pt-24 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:px-12">
          <div>
            <h1 className="font-display text-[2.75rem] text-balance sm:text-6xl lg:text-[4.25rem]">
              Mue for your desktop
            </h1>
            <p className="mt-6 max-w-lg text-lg text-muted-foreground">
              A small tray app that sets your wallpaper to a new Mue photo every so often. Free and
              open source, for Windows, macOS and Linux.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <a href={`${DESKTOP_REPO_URL}/releases/latest`} target="_blank" rel="noreferrer">
                  <Download className="h-5 w-5" aria-hidden="true" />
                  Download Mue Desktop
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href={DESKTOP_REPO_URL} target="_blank" rel="noreferrer">
                  <GitHubIcon className="h-5 w-5" aria-hidden="true" />
                  View source
                </a>
              </Button>
            </div>
          </div>

          <DesktopPreview />
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
          <h2 className="font-display text-3xl sm:text-4xl">A fresh view, all day</h2>
          <ul className="mt-10 grid gap-10 md:grid-cols-3 md:gap-12">
            {features.map(({ title, description }) => (
              <li key={title}>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-1.5 text-muted-foreground">{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-border bg-muted/50 py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
          <h2 className="font-display text-3xl sm:text-4xl">Supported systems</h2>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-xl bg-border shadow-[0_0_0_1px_var(--border)] md:grid-cols-3">
            {systems.map(({ name, versions, format }) => (
              <li key={name} className="bg-card p-6">
                <h3 className="text-lg font-bold">{name}</h3>
                <p className="mt-1.5 text-muted-foreground">{versions}</p>
                <p className="text-muted-foreground">{format}</p>
              </li>
            ))}
          </ul>
          <p className="mt-5 max-w-3xl text-sm text-muted-foreground">
            On GNOME, you'll need the{' '}
            <a
              href="https://extensions.gnome.org/extension/615/appindicator-support/"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-foreground underline-offset-4 hover:underline"
            >
              AppIndicator extension
            </a>{' '}
            to see the tray icon. Mue Desktop has mostly been tested on Windows 11 so far.{' '}
            <a
              href={`${DESKTOP_REPO_URL}/issues`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium text-foreground underline-offset-4 hover:underline"
            >
              Report a problem
              <ArrowUpRight className={cn('h-3.5 w-3.5', nudgeStyles.out)} aria-hidden="true" />
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}

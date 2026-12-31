import { Download } from 'lucide-react';

import { DesktopPreview } from '@/app/[locale]/(site)/desktop/_components/DesktopPreview';
import { GitHubIcon } from '@/app/components/BrandIcons';
import { Button } from '@/app/components/ui/Button';
import { DESKTOP_REPO_URL } from '@/app/lib/constants/apps';
import { localizedMetadata } from '@/app/lib/i18n/metadata';
import { getI18n } from '@/app/lib/i18n/server';
import { T } from '@/app/lib/i18n/client';

export function generateMetadata() {
  return localizedMetadata('/desktop', (t) => ({
    title: t('desktop.meta.title'),
    description: t('desktop.meta.description'),
  }));
}

const features = ['schedule', 'photos', 'tray'] as const;

const systems = [
  { id: 'windows', name: 'Windows' },
  { id: 'mac', name: 'macOS' },
  { id: 'linux', name: 'Linux' },
] as const;

export default async function Page() {
  const { t } = await getI18n();

  return (
    <div>
      <section className="border-b border-border">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-6 pt-16 pb-20 sm:pt-24 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:px-12">
          <div>
            <h1 className="font-display text-[2.75rem] text-balance sm:text-6xl lg:text-[4.25rem]">
              {t('desktop.title')}
            </h1>
            <p className="mt-6 max-w-lg text-lg text-muted-foreground">
              {t('desktop.description')}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <a href={`${DESKTOP_REPO_URL}/releases/latest`} target="_blank" rel="noreferrer">
                  <Download className="h-5 w-5" aria-hidden="true" />
                  {t('desktop.download')}
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href={DESKTOP_REPO_URL} target="_blank" rel="noreferrer">
                  <GitHubIcon className="h-5 w-5" aria-hidden="true" />
                  {t('desktop.source')}
                </a>
              </Button>
            </div>
          </div>

          <DesktopPreview />
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
          <h2 className="font-display text-3xl sm:text-4xl">{t('desktop.features_title')}</h2>
          <ul className="mt-10 grid gap-10 md:grid-cols-3 md:gap-12">
            {features.map((id) => (
              <li key={id}>
                <h3 className="text-lg font-bold">{t(`desktop.features.${id}.title`)}</h3>
                <p className="mt-1.5 text-muted-foreground">
                  {t(`desktop.features.${id}.description`)}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-border bg-muted/50 py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
          <h2 className="font-display text-3xl sm:text-4xl">{t('desktop.systems_title')}</h2>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-xl bg-border shadow-[0_0_0_1px_var(--border)] md:grid-cols-3">
            {systems.map(({ id, name }) => (
              <li key={name} className="bg-card p-6">
                <h3 className="text-lg font-bold">{name}</h3>
                <p className="mt-1.5 text-muted-foreground">
                  {t(`desktop.systems.${id}.versions`)}
                </p>
                <p className="text-muted-foreground">{t(`desktop.systems.${id}.format`)}</p>
              </li>
            ))}
          </ul>
          <p className="mt-5 max-w-3xl text-sm text-muted-foreground">
            <T
              id="desktop.gnome"
              values={{
                extension: (
                  <a
                    href="https://extensions.gnome.org/extension/615/appindicator-support/"
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-foreground underline-offset-4 hover:underline"
                  >
                    {t('desktop.gnome_extension')}
                  </a>
                ),
              }}
            />
          </p>
        </div>
      </section>
    </div>
  );
}

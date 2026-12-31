import { nudgeStyles } from '@mue/ui/motion-styles';
import { cn } from '@/app/lib/utils';
import type { ReactNode } from 'react';
import Link from '@/app/components/Link';

import { ArrowRight, Check, Download, LayoutGrid, Palette, Ruler, Type, X } from 'lucide-react';

import { ColorSwatch } from '@/app/[locale]/(site)/branding/_components/ColorSwatch';
import { LegalContact } from '@/app/[locale]/(site)/_components/legal/LegalPage';
import Logo from '@/app/components/Logo';
import { Button } from '@/app/components/ui/Button';

import { circleColors, markColors } from './palette';
import { localizedMetadata } from '@/app/lib/i18n/metadata';
import { getI18n } from '@/app/lib/i18n/server';
import { T } from '@/app/lib/i18n/client';

export function generateMetadata() {
  return localizedMetadata('/branding', (t) => ({
    title: t('branding.meta.title'),
    description: t('branding.meta.description'),
  }));
}

const weights = [
  { id: 'regular', value: 400 },
  { id: 'medium', value: 500 },
  { id: 'semibold', value: 600 },
  { id: 'bold', value: 700 },
] as const;

const dos = ['spacing', 'ratio', 'palette', 'credit'] as const;
const donts = ['colours', 'distort', 'busy', 'recreate'] as const;

const designPages = [
  { id: 'colour', href: '/docs/design/foundations/colour', Icon: Palette },
  { id: 'type', href: '/docs/design/foundations/type', Icon: Type },
  { id: 'size', href: '/docs/design/foundations/size-and-shape', Icon: Ruler },
  { id: 'components', href: '/docs/design', Icon: LayoutGrid },
] as const;

function BrandSection({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className="grid grid-cols-[minmax(0,1fr)] gap-8 border-t border-border pt-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16"
    >
      <div>
        <h2 id={id} className="font-display text-3xl">
          {title}
        </h2>
        <p className="mt-4 text-muted-foreground">{intro}</p>
      </div>
      <div>{children}</div>
    </section>
  );
}

export default async function BrandingPage() {
  const { t } = await getI18n();

  return (
    <div className="mx-auto w-full max-w-6xl px-6 pb-24 pt-16 sm:pt-24 lg:px-12">
      <header>
        <h1 className="font-display text-balance text-[2.75rem] text-foreground sm:text-6xl lg:text-7xl">
          {t('branding.title')}
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
          <T
            id="branding.description"
            values={{
              about: (
                <Link
                  href="/about"
                  className="font-medium text-foreground underline underline-offset-4"
                >
                  {t('branding.about')}
                </Link>
              ),
            }}
          />
        </p>
      </header>

      <div className="animate-fade-up mt-14 grid gap-3 sm:grid-cols-2">
        <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-[#f5f5f5] shadow-[0_0_0_1px_var(--border)]">
          <Logo className="h-auto w-[42%]" role="img" aria-label={t('branding.logo_light')} />
        </div>
        <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-ink shadow-[0_0_0_1px_var(--border)]">
          <Logo className="h-auto w-[42%]" role="img" aria-label={t('branding.logo_dark')} />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button asChild>
          <a href="/branding/mue-logo.svg" download>
            <Download />
            {t('branding.svg')}
          </a>
        </Button>
        <Button variant="outline" asChild>
          <a href="/branding/mue-logo.png" download>
            <Download />
            {t('branding.png')}
          </a>
        </Button>
        <p className="plate-caption">{t('branding.png_note')}</p>
      </div>

      <div className="mt-24 space-y-20">
        <BrandSection
          id="name-heading"
          title={t('branding.name.title')}
          intro={t('branding.name.intro')}
        >
          <p className="font-display text-[clamp(2.25rem,7vw,4.5rem)] leading-[1.05]">
            <span className="text-brand-ink">M</span>odifiable.
            <br />
            <span className="text-brand-ink">U</span>ser-centric.
            <br />
            <span className="text-brand-ink">E</span>xperience.
          </p>
          <p className="mt-8 text-xl font-semibold">Stop staring at blank tabs.</p>
        </BrandSection>

        <BrandSection
          id="colour-heading"
          title={t('branding.colour.title')}
          intro={t('branding.colour.intro')}
        >
          <h3 className="plate-caption">{t('branding.colour.circle')}</h3>
          <div
            className="mt-3 h-24 rounded-xl"
            style={{ backgroundImage: 'linear-gradient(90deg, #FF5C25, #D21A11 48%, #FF456E)' }}
          />
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {circleColors.map(({ id, hex }) => (
              <ColorSwatch key={hex} name={t(`branding.colours.${id}`)} hex={hex} />
            ))}
          </div>

          <h3 className="plate-caption mt-10">{t('branding.colour.mark')}</h3>
          <div
            className="mt-3 h-24 rounded-xl"
            style={{ backgroundImage: 'linear-gradient(90deg, #F18D91, #FBD3C6)' }}
          />
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {markColors.map(({ id, hex }) => (
              <ColorSwatch key={hex} name={t(`branding.colours.${id}`)} hex={hex} />
            ))}
          </div>
        </BrandSection>

        <BrandSection
          id="type-heading"
          title={t('branding.type.title')}
          intro={
            <T
              id="branding.type.intro"
              values={{
                font: (
                  <a
                    href="https://fonts.google.com/specimen/Lexend+Deca"
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-brand-ink underline decoration-brand/40 hover:decoration-brand"
                  >
                    Lexend Deca
                  </a>
                ),
              }}
            />
          }
        >
          <div className="rounded-xl bg-muted/60 p-6 sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <p className="font-display text-[7rem] leading-none sm:text-[9rem]">Aa</p>
              <p className="max-w-xs font-mono text-sm leading-relaxed text-muted-foreground">
                ABCDEFGHIJKLMNOPQRSTUVWXYZ
                <br />
                abcdefghijklmnopqrstuvwxyz
                <br />
                0123456789
              </p>
            </div>
            <ul className="mt-8 divide-y divide-border border-t border-border">
              {weights.map((weight) => (
                <li key={weight.value} className="flex items-baseline justify-between gap-6 py-4">
                  <span className="min-w-0 truncate text-2xl" style={{ fontWeight: weight.value }}>
                    Stop staring at blank tabs.
                  </span>
                  <span className="plate-caption shrink-0 tabular">
                    {t(`branding.weights.${weight.id}`)} {weight.value}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </BrandSection>

        <BrandSection
          id="usage-heading"
          title={t('branding.usage.title')}
          intro={t('branding.usage.intro')}
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-muted/60 p-6">
              <h3 className="text-lg font-semibold">{t('branding.usage.do')}</h3>
              <ul className="mt-4 space-y-3">
                {dos.map((item) => (
                  <li key={item} className="flex gap-3 text-[0.9375rem] text-muted-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    {t(`branding.dos.${item}`)}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl bg-muted/60 p-6">
              <h3 className="text-lg font-semibold">{t('branding.usage.dont')}</h3>
              <ul className="mt-4 space-y-3">
                {donts.map((item) => (
                  <li key={item} className="flex gap-3 text-[0.9375rem] text-muted-foreground">
                    <X className="mt-0.5 size-4 shrink-0 text-destructive" />
                    {t(`branding.donts.${item}`)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </BrandSection>

        <BrandSection
          id="design-heading"
          title={t('branding.design.title')}
          intro={t('branding.design.intro')}
        >
          <ul className="grid gap-3 sm:grid-cols-2">
            {designPages.map(({ id, href, Icon }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group flex h-full items-start gap-4 rounded-xl bg-muted/60 p-6 transition-colors hover:bg-muted"
                >
                  <Icon className="mt-1 size-5 shrink-0 text-brand-ink" aria-hidden="true" />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-3 text-lg font-semibold">
                      {t(`branding.pages.${id}.title`)}
                      <ArrowRight
                        className={cn(
                          'size-4 text-muted-foreground group-hover:text-foreground',
                          nudgeStyles.forward,
                        )}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="mt-1 block text-[0.9375rem] text-muted-foreground">
                      {t(`branding.pages.${id}.description`)}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </BrandSection>

        <LegalContact>{t('branding.contact')}</LegalContact>
      </div>
    </div>
  );
}

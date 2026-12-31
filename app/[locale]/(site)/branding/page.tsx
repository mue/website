import { nudgeStyles } from '@mue/ui/motion-styles';
import { cn } from '@/app/lib/utils';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';

import { ArrowRight, Check, Download, LayoutGrid, Palette, Ruler, Type, X } from 'lucide-react';

import { ColorSwatch } from '@/app/[locale]/(site)/branding/_components/ColorSwatch';
import { LegalContact } from '@/app/[locale]/(site)/_components/legal/LegalPage';
import Logo from '@/app/components/Logo';
import { Button } from '@/app/components/ui/Button';

import { circleColors, markColors } from './palette';

export const metadata: Metadata = {
  alternates: { canonical: '/branding' },
  title: 'Mue logo and brand guidelines | Mue',
  description:
    'Download the official Mue logo as SVG or PNG, with its colours, its font and a few rules for using them.',
};

const weights = [
  { label: 'Regular', value: 400 },
  { label: 'Medium', value: 500 },
  { label: 'SemiBold', value: 600 },
  { label: 'Bold', value: 700 },
];

const dos = [
  'Use the logo with adequate spacing around it',
  "Maintain the logo's aspect ratio when scaling",
  'Use the provided colour palette consistently',
  'Credit Mue when featuring our brand',
];

const donts = [
  'Modify the logo colours or gradient',
  'Distort, rotate, or alter the logo in any way',
  'Use the logo on busy or conflicting backgrounds',
  'Recreate or modify the logo yourself',
];

const designPages = [
  {
    title: 'Colour',
    description: 'Every colour, in light and dark.',
    href: '/docs/design/foundations/colour',
    Icon: Palette,
  },
  {
    title: 'Type',
    description: 'Text sizes and weights.',
    href: '/docs/design/foundations/type',
    Icon: Type,
  },
  {
    title: 'Size and shape',
    description: 'Heights, corners and spacing.',
    href: '/docs/design/foundations/size-and-shape',
    Icon: Ruler,
  },
  {
    title: 'Components',
    description: 'Buttons, menus, dialogs and more.',
    href: '/docs/design',
    Icon: LayoutGrid,
  },
];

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

export default function BrandingPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 pb-24 pt-16 sm:pt-24 lg:px-12">
      <header>
        <h1 className="font-display text-balance text-[2.75rem] text-foreground sm:text-6xl lg:text-7xl">
          Brand Guidelines
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
          Logos, colours, and usage guidelines for representing Mue consistently across all
          contexts. For our story and screenshots, see{' '}
          <Link href="/about" className="font-medium text-foreground underline underline-offset-4">
            about Mue
          </Link>
          .
        </p>
      </header>

      <div className="animate-fade-up mt-14 grid gap-3 sm:grid-cols-2">
        <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-[#f5f5f5] shadow-[0_0_0_1px_var(--border)]">
          <Logo className="h-auto w-[42%]" role="img" aria-label="Mue logo on a light background" />
        </div>
        <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-ink shadow-[0_0_0_1px_var(--border)]">
          <Logo className="h-auto w-[42%]" role="img" aria-label="Mue logo on a dark background" />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button asChild>
          <a href="/branding/mue-logo.svg" download>
            <Download />
            Download SVG
          </a>
        </Button>
        <Button variant="outline" asChild>
          <a href="/branding/mue-logo.png" download>
            <Download />
            Download PNG
          </a>
        </Button>
        <p className="plate-caption">PNG is 500 × 500 with a transparent background.</p>
      </div>

      <div className="mt-24 space-y-20">
        <BrandSection
          id="name-heading"
          title="The name"
          intro="Mue stands for the three ideas behind it. The taglines are fixed: please quote them as written."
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
          title="Colour"
          intro="Our palette is inspired by sunrises and new beginnings. Every colour comes from the logo. Click a swatch to copy its hex code."
        >
          <h3 className="plate-caption">Circle gradient</h3>
          <div
            className="mt-3 h-24 rounded-xl"
            style={{ backgroundImage: 'linear-gradient(90deg, #FF5C25, #D21A11 48%, #FF456E)' }}
          />
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {circleColors.map((color) => (
              <ColorSwatch key={color.hex} {...color} />
            ))}
          </div>

          <h3 className="plate-caption mt-10">Mark gradient</h3>
          <div
            className="mt-3 h-24 rounded-xl"
            style={{ backgroundImage: 'linear-gradient(90deg, #F18D91, #FBD3C6)' }}
          />
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {markColors.map((color) => (
              <ColorSwatch key={color.hex} {...color} />
            ))}
          </div>
        </BrandSection>

        <BrandSection
          id="type-heading"
          title="Typography"
          intro={
            <>
              Mue is set in{' '}
              <a
                href="https://fonts.google.com/specimen/Lexend+Deca"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-brand-ink underline decoration-brand/40 hover:decoration-brand"
              >
                Lexend Deca
              </a>
              , in the extension and on this site: bold for headings, regular for body text.
            </>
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
                    {weight.label} {weight.value}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </BrandSection>

        <BrandSection
          id="usage-heading"
          title="Usage"
          intro="Follow these guidelines to keep the Mue brand consistent and recognisable."
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-muted/60 p-6">
              <h3 className="text-lg font-semibold">Do</h3>
              <ul className="mt-4 space-y-3">
                {dos.map((item) => (
                  <li key={item} className="flex gap-3 text-[0.9375rem] text-muted-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl bg-muted/60 p-6">
              <h3 className="text-lg font-semibold">Don&apos;t</h3>
              <ul className="mt-4 space-y-3">
                {donts.map((item) => (
                  <li key={item} className="flex gap-3 text-[0.9375rem] text-muted-foreground">
                    <X className="mt-0.5 size-4 shrink-0 text-destructive" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </BrandSection>

        <BrandSection
          id="design-heading"
          title="Design system"
          intro="The components, sizes and colours used in the extension, on this site and in the photo library."
        >
          <ul className="grid gap-3 sm:grid-cols-2">
            {designPages.map(({ title, description, href, Icon }) => (
              <li key={href}>
                <Link
                  href={href as any}
                  className="group flex h-full items-start gap-4 rounded-xl bg-muted/60 p-6 transition-colors hover:bg-muted"
                >
                  <Icon className="mt-1 size-5 shrink-0 text-brand-ink" aria-hidden="true" />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-3 text-lg font-semibold">
                      {title}
                      <ArrowRight
                        className={cn(
                          'size-4 text-muted-foreground group-hover:text-foreground',
                          nudgeStyles.forward,
                        )}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="mt-1 block text-[0.9375rem] text-muted-foreground">
                      {description}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </BrandSection>

        <LegalContact>
          If you need additional brand assets or have questions about using our brand, reach out.
        </LegalContact>
      </div>
    </div>
  );
}

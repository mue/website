import { nudgeStyles } from '@mue/ui/motion-styles';
import { cn } from '@/app/lib/utils';
import type { Metadata } from 'next';
import Link from 'next/link';

import { ArrowRight, Layers3, LayoutGrid, Palette, PlugZap } from 'lucide-react';

import { DocsShell } from '@/app/[locale]/(content)/docs/_components/DocsShell';
import { TopicLink } from '@/app/[locale]/(content)/docs/_components/TopicLink';
import { buttonVariants } from '@/app/components/ui/Button';

import { findDocsNode } from '@/app/lib/docs';

const DESCRIPTION =
  'How to install Mue, make widgets and packs for it, use its API, translate it and work on its code.';

export const metadata: Metadata = {
  alternates: { canonical: '/docs' },
  title: 'Documentation: install, extend and translate Mue | Mue',
  description: DESCRIPTION,
};

const startHere = [
  {
    title: 'Introduction',
    description: 'What Mue is, what it does and how it handles your data.',
    href: '/docs/introduction',
  },
  {
    title: 'Installation',
    description: 'Add Mue to Chrome, Edge, Firefox and other browsers.',
    href: '/docs/installation',
  },
  {
    title: 'Guides to your new tab',
    description: 'Change your new tab page, and get ideas for how it can look.',
    href: '/blog/tag/tutorial',
  },
  {
    title: 'FAQ',
    description: 'Quick answers about price, privacy, browsers and your data.',
    href: '/docs/faq',
  },
];

const sections = [
  { slug: 'marketplace', icon: Layers3 },
  { slug: 'widgets', icon: LayoutGrid },
  { slug: 'api', icon: PlugZap },
  { slug: 'design', icon: Palette },
].flatMap(({ slug, icon }) => {
  const node = findDocsNode([slug]);
  return node ? [{ ...node, icon }] : [];
});

const contribute = [
  {
    title: 'Translations',
    description: 'Help localise Mue on Weblate.',
    href: '/docs/translations',
  },
  {
    title: 'Development',
    description: 'Run Mue locally and open a pull request.',
    href: '/docs/development',
  },
  {
    title: 'Edit these docs',
    description: 'Spotted a gap? Improve these pages on GitHub.',
    href: 'https://github.com/mue/mue/tree/main/docs',
  },
];

const sectionTitle = 'font-display text-2xl sm:text-[1.75rem]';

export default function DocsIndexPage() {
  return (
    <DocsShell
      breadcrumb={[{ label: 'Documentation' }]}
      header={
        <div className="max-w-2xl">
          <h1 className="font-display text-[2.5rem] text-balance md:text-5xl">Documentation</h1>
          <p className="mt-4 text-base text-pretty text-muted-foreground md:text-lg">
            How to install, extend and contribute to Mue: from your first new tab to building on the
            API or with the design system.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/docs/introduction" className={buttonVariants({ size: 'lg' })}>
              Get started
              <ArrowRight className={cn('size-4', nudgeStyles.forward)} />
            </Link>
            <Link href="/demo" className={buttonVariants({ variant: 'outline', size: 'lg' })}>
              View live demo
            </Link>
          </div>
        </div>
      }
    >
      <section aria-labelledby="start-title">
        <h2 id="start-title" className={sectionTitle}>
          Start here
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          {startHere.map((item) => (
            <TopicLink key={item.href} {...item} />
          ))}
        </ul>
      </section>

      <section aria-labelledby="sections-title">
        <h2 id="sections-title" className={sectionTitle}>
          Guides and reference
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {sections.map((section) => (
            <div key={section.href} className="rounded-xl bg-muted/60 p-6">
              <h3 className="text-lg font-bold">
                <Link
                  href={section.href as any}
                  className="flex items-center gap-2.5 transition-colors hover:text-brand-ink"
                >
                  <section.icon className="size-5 text-brand-ink" />
                  {section.title}
                </Link>
              </h3>
              <p className="mt-1 text-[0.9375rem] text-muted-foreground">{section.description}</p>
              <ul className="mt-5 space-y-1">
                {section.children?.map((page) => (
                  <li key={page.href}>
                    <Link
                      href={page.href as any}
                      className="group flex items-center gap-2 py-1.5 text-[0.9375rem] font-medium transition-colors hover:text-brand-ink"
                    >
                      {page.title}
                      <ArrowRight
                        className={cn(
                          'size-4 text-muted-foreground group-hover:text-brand-ink',
                          nudgeStyles.forward,
                        )}
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="contribute-title">
        <h2 id="contribute-title" className={sectionTitle}>
          Contribute
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          {contribute.map((item) => (
            <TopicLink key={item.href} {...item} />
          ))}
        </ul>
      </section>
    </DocsShell>
  );
}

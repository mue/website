import type { Metadata } from 'next';
import Link from 'next/link';

import { ArrowRight, ArrowUpRight, Layers3, PlugZap } from 'lucide-react';

import { DocsShell } from '@/app/(content)/docs/_components/DocsShell';
import { buttonVariants } from '@/app/components/ui/Button';

import { type DocTreeNode, getDocsTree } from '@/app/lib/docs';

const DESCRIPTION =
  'Read up on how to install, extend and contribute to Mue Tab. Covers everything from quickstart guides to API changelogs and more!';

export const metadata: Metadata = {
  alternates: { canonical: '/docs' },
  title: 'Documentation | Mue',
  description: DESCRIPTION,
  openGraph: { title: 'Documentation | Mue', description: DESCRIPTION },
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
    title: 'FAQ',
    description: 'Quick answers about privacy, branding and common issues.',
    href: '/docs/faq',
  },
];

const guides = [
  {
    slug: 'marketplace',
    title: 'Marketplace',
    description: 'Make and submit photo, quote and preset packs.',
    icon: Layers3,
  },
  {
    slug: 'api',
    title: 'API',
    description: 'The open REST API behind Mue’s images and quotes.',
    icon: PlugZap,
  },
];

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

export default async function DocsIndexPage() {
  const tree = await getDocsTree();
  const pagesIn = (slug: string): DocTreeNode[] =>
    tree.find((node) => node.slug.join('/') === slug)?.children ?? [];

  return (
    <DocsShell
      breadcrumb={[{ label: 'Documentation' }]}
      header={
        <div className="max-w-2xl">
          <h1 className="font-display text-[2.5rem] text-balance md:text-5xl">Documentation</h1>
          <p className="mt-4 text-base text-pretty text-muted-foreground md:text-lg">
            How to install, extend and contribute to Mue: from your first new tab to building on the
            API.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/docs/introduction" className={buttonVariants({ size: 'lg' })}>
              Get started
              <ArrowRight className="size-4" />
            </Link>
            <Link href="/demo" className={buttonVariants({ variant: 'ghost', size: 'lg' })}>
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

      <section aria-labelledby="guides-title">
        <h2 id="guides-title" className={sectionTitle}>
          Guides
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {guides.map((guide) => (
            <div key={guide.slug} className="rounded-xl bg-muted/60 p-6">
              <h3 className="flex items-center gap-2.5 text-lg font-bold">
                <guide.icon className="size-5 text-brand-ink" />
                {guide.title}
              </h3>
              <p className="mt-1 text-[0.9375rem] text-muted-foreground">{guide.description}</p>
              <ul className="mt-5 space-y-1">
                {pagesIn(guide.slug).map((page) => (
                  <li key={page.href}>
                    <Link
                      href={page.href as any}
                      className="group flex items-center gap-2 py-1.5 text-[0.9375rem] font-medium transition-colors hover:text-brand-ink"
                    >
                      {page.title}
                      <ArrowRight className="size-4 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-brand-ink" />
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

type Topic = { title: string; description: string; href: string };

function TopicLink({ title, description, href }: Topic) {
  const external = href.startsWith('http');
  const Icon = external ? ArrowUpRight : ArrowRight;
  const body = (
    <>
      <span className="flex items-center gap-2 font-semibold transition-colors group-hover:text-brand-ink">
        {title}
        <Icon className="size-4 text-brand-ink transition-transform group-hover:translate-x-1" />
      </span>
      <span className="mt-1 block text-[0.9375rem] text-muted-foreground">{description}</span>
    </>
  );
  const className =
    'group block h-full rounded-xl bg-muted/60 p-5 transition-colors hover:bg-muted';

  return (
    <li>
      {external ? (
        <a href={href} target="_blank" rel="noreferrer" className={className}>
          {body}
        </a>
      ) : (
        <Link href={href as any} className={className}>
          {body}
        </Link>
      )}
    </li>
  );
}

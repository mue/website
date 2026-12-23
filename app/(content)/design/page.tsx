import type { Metadata } from 'next';
import Link from 'next/link';

import { ArrowRight } from 'lucide-react';

import { ComponentGallery } from '@/app/(content)/design/_components/ComponentGallery';
import { SettingsExample } from '@/app/(content)/design/_components/SettingsExample';
import { DocsShell } from '@/app/(content)/docs/_components/DocsShell';
import { TopicLink } from '@/app/(content)/docs/_components/TopicLink';
import { GitHubIcon } from '@/app/components/BrandIcons';
import { Button } from '@/app/components/ui/Button';
import { CopyButton } from '@/app/components/ui/CopyButton';

import { uiVersion } from '@/app/lib/design-tokens.generated';
import { design } from '@/app/lib/docs';

const INSTALL = `bun add github:mue/ui#v${uiVersion} radix-ui lucide-react tw-animate-css`;

export const metadata: Metadata = {
  alternates: { canonical: '/design' },
  title: 'Design system | Mue',
  description:
    'The colours, sizes, type and React components shared by the Mue extension, website and photo library.',
};

const sectionTitle = 'font-display text-2xl sm:text-[1.75rem]';

export default async function DesignIndexPage() {
  const pages = await design.getAllMeta();
  const pagesIn = (section: string) =>
    pages
      .filter(({ slug }) => slug.length > 1 && slug[0] === section)
      .map(({ title, description = '', href }) => ({ title, description, href }));

  return (
    <DocsShell
      breadcrumb={[{ label: design.name }]}
      header={
        <div className="max-w-2xl">
          <h1 className="font-display text-[2.5rem] text-balance md:text-5xl">Mue design system</h1>
          <p className="mt-4 text-base text-pretty text-muted-foreground md:text-lg">
            The colours, sizes, type and React components shared by the Mue extension, website and
            photo library.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button size="lg" asChild>
              <Link href={'/design/getting-started' as any}>
                Get started
                <ArrowRight />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href={design.repository} target="_blank" rel="noreferrer">
                <GitHubIcon />
                View on GitHub
              </a>
            </Button>
          </div>

          <div className="mt-6 flex items-center gap-2 rounded-xl bg-muted py-1.5 pr-1.5 pl-4">
            <code
              tabIndex={0}
              aria-label="Install command"
              className="min-w-0 flex-1 overflow-x-auto py-1.5 font-mono text-(length:--text-label) whitespace-nowrap [scrollbar-width:none]"
            >
              {INSTALL}
            </code>
            <CopyButton text={INSTALL} size="sm" showText />
          </div>
        </div>
      }
    >
      <section aria-labelledby="together-title">
        <h2 id="together-title" className={sectionTitle}>
          Built from the same parts
        </h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          This is a working example made only from the package. Nothing you change is saved.
        </p>
        <div className="mt-6 rounded-xl bg-background p-4 ring-1 ring-border sm:p-6">
          <SettingsExample />
        </div>
      </section>

      <section aria-labelledby="foundations-title">
        <h2 id="foundations-title" className={sectionTitle}>
          Foundations
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {pagesIn('foundations').map((page) => (
            <TopicLink key={page.href} {...page} />
          ))}
        </ul>
      </section>

      <section aria-labelledby="components-title">
        <h2 id="components-title" className={sectionTitle}>
          Components
        </h2>
        <div className="mt-6">
          <ComponentGallery />
        </div>
      </section>

      <section aria-labelledby="patterns-title">
        <h2 id="patterns-title" className={sectionTitle}>
          Patterns
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {pagesIn('patterns').map((page) => (
            <TopicLink key={page.href} {...page} />
          ))}
        </ul>
      </section>

      <section aria-labelledby="package-title">
        <h2 id="package-title" className={sectionTitle}>
          The package
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          <TopicLink
            title="Changelog"
            description={`What changed, up to version ${uiVersion}.`}
            href="/design/changelog"
          />
          <TopicLink
            title="GitHub"
            description="The source, issues and releases."
            href={design.repository}
          />
          <TopicLink
            title="llms.txt"
            description="Every page as Markdown, for coding agents."
            href="/design/llms.txt"
          />
        </ul>
      </section>
    </DocsShell>
  );
}

import { nudgeStyles } from '@mue/ui/motion-styles';
import { cn } from '@/app/lib/utils';
import type { Metadata } from 'next';
import Link from 'next/link';

import { ArrowRight } from 'lucide-react';

import { ComponentGallery } from '@/app/[locale]/(content)/docs/design/_components/ComponentGallery';
import { SettingsExample } from '@/app/[locale]/(content)/docs/design/_components/SettingsExample';
import {
  docsBreadcrumb,
  pageMetadata,
} from '@/app/[locale]/(content)/docs/_components/DocsArticle';
import { DocsShell } from '@/app/[locale]/(content)/docs/_components/DocsShell';
import { TopicLink } from '@/app/[locale]/(content)/docs/_components/TopicLink';
import { GitHubIcon } from '@/app/components/BrandIcons';
import { Button } from '@/app/components/ui/Button';
import { CopyButton } from '@/app/components/ui/CopyButton';

import { uiVersion } from '@/app/lib/design-tokens.generated';
import { designDocs, findDocsNode } from '@/app/lib/docs';

const INSTALL = `bun add github:mue/ui#v${uiVersion} radix-ui lucide-react tw-animate-css`;

const DESCRIPTION =
  'The colours, sizes, type and React components shared by the Mue extension, website and photo library.';

export const metadata: Metadata = pageMetadata('/docs/design', 'Design system | Mue', DESCRIPTION);

const sectionTitle = 'font-display text-2xl sm:text-[1.75rem]';

const topicsIn = (section: string) =>
  (findDocsNode(['design', section])?.children ?? []).map(({ title, description = '', href }) => ({
    title,
    description,
    href,
  }));

export default function DesignIndexPage() {
  return (
    <DocsShell
      breadcrumb={docsBreadcrumb(['design'], 'Design system')}
      header={
        <div className="max-w-2xl">
          <h1 className="font-display text-[2.5rem] text-balance md:text-5xl">Mue design system</h1>
          <p className="mt-4 text-base text-pretty text-muted-foreground md:text-lg">
            {DESCRIPTION}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button size="lg" asChild>
              <Link href={'/docs/design/getting-started' as any}>
                Get started
                <ArrowRight className={cn(nudgeStyles.forward)} />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href={designDocs.repository} target="_blank" rel="noreferrer">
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
          {topicsIn('foundations').map((page) => (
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
          {topicsIn('patterns').map((page) => (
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
            href="/docs/design/changelog"
          />
          <TopicLink
            title="GitHub"
            description="The source, issues and releases."
            href={designDocs.repository}
          />
          <TopicLink
            title="llms.txt"
            description="Every page as Markdown, for coding agents."
            href="/docs/design/llms.txt"
          />
        </ul>
      </section>
    </DocsShell>
  );
}

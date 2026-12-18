import { createFileRoute, Link } from '@tanstack/react-router';

import { ArrowRight, BookOpen, Layers3, PlugZap, FileEdit } from 'lucide-react';

import { DocsShell } from '@/components/docs/docs-shell';
import { buttonVariants } from '@/components/ui/button';

import { getAllDocsMeta, getDocsTree } from '@/lib/docs';
import { cn } from '@/lib/utils';

const featureHighlights = [
  {
    title: 'Marketplace',
    description:
      'Create photo packs, quote packs and preset settings for the Mue community to enjoy.',
    icon: Layers3,
    href: '/docs/marketplace/introduction',
  },
  {
    title: 'API',
    description:
      "Build applications based on Mue's open REST API, the same one the extension uses.",
    icon: PlugZap,
    href: '/docs/api/introduction',
  },
  {
    title: 'Translate',
    description: 'Help localise Mue for the world with our Weblate-powered localisation system.',
    icon: BookOpen,
    href: '/docs/translations',
  },
];

export const Route = createFileRoute('/docs/')({
  loader: async () => {
    const [tree, docsMeta] = await Promise.all([getDocsTree(), getAllDocsMeta()]);
    return { tree, docsMeta };
  },
  head: () => ({
    meta: [
      { title: 'Documentation | Mue' },
      {
        name: 'description',
        content:
          'Read up on how to install, extend and contribute to Mue Tab. Covers everything from quickstart guides to API changelogs and more!',
      },
      { property: 'og:title', content: 'Documentation | Mue' },
      {
        property: 'og:description',
        content:
          'Read up on how to install, extend and contribute to Mue Tab. Covers everything from quickstart guides to API changelogs and more!',
      },
    ],
  }),
  component: DocsIndexPage,
});

function DocsIndexPage() {
  const { tree } = Route.useLoaderData();

  return (
    <DocsShell
      breadcrumb={[{ label: 'Documentation' }]}
      header={
        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_260px]">
          <div className="space-y-4">
            <h1 className="font-display text-[2.5rem] md:text-5xl">
              Explore Mue&apos;s documentation
            </h1>
            <p className="text-muted-foreground text-base md:text-lg">
              Read up on how to install, extend and contribute to Mue Tab.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link to="/docs/introduction" className={cn(buttonVariants({ size: 'lg' }))}>
                Get started
                <ArrowRight className="size-4" />
              </Link>
              <Link to="/demo" className={cn(buttonVariants({ variant: 'ghost', size: 'lg' }))}>
                View live demo
              </Link>
            </div>
          </div>
        </div>
      }
    >
      <section className="space-y-6">
        <header className="flex flex-col gap-2">
          <h2 className="text-xl font-semibold">Pick a feature</h2>
          <p className="text-sm text-muted-foreground">
            Dive into step-by-step guides designed for creators, developers and translators.
          </p>
        </header>

        <div className="grid gap-x-6 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
          {featureHighlights.map((feature) => (
            <Link
              key={feature.title}
              to={feature.href as any}
              className="group flex flex-col gap-3 border-t border-border pt-4 transition-colors hover:border-brand"
            >
              <div className="space-y-2">
                <h3 className="flex items-center gap-2.5 text-lg font-bold">
                  <feature.icon className="size-5 text-brand-ink" />
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
              <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-brand-ink">
                Read more
                <ArrowRight className="size-4 transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <header className="flex flex-col gap-2">
          <h2 className="text-xl font-semibold">All documentation</h2>
          <p className="text-sm text-muted-foreground">
            Browse every guide and reference, grouped by section.
          </p>
        </header>

        <div className="grid gap-4 lg:auto-rows-fr lg:grid-cols-2 lg:gap-6">
          {tree
            .filter((section) => section.children && section.children.length > 0)
            .map((section) => (
              <article
                key={section.slug.join('/')}
                className="flex flex-col rounded-lg border bg-card p-4 transition hover:border-foreground/40 lg:rounded-md lg:p-6 lg:row-span-2"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold lg:text-lg">{section.title}</h3>
                    <p className="mt-0.5 text-xs text-muted-foreground lg:mt-1 lg:text-sm">
                      {section.children!.length} topic
                      {section.children!.length !== 1 && 's'}
                    </p>
                  </div>
                  <Link
                    to={section.href as any}
                    className="text-xs font-medium text-brand-ink hover:underline lg:text-sm"
                  >
                    View all
                  </Link>
                </div>

                <ul className="mt-3 space-y-2 lg:mt-4 lg:space-y-3">
                  {section.children!.slice(0, 3).map((child) => (
                    <li key={child.slug.join('/')}>
                      <Link
                        to={child.href as any}
                        className="group flex items-center justify-between rounded-lg border border-dashed border-transparent px-2 py-1.5 text-sm transition hover:border-foreground/40 hover:bg-primary/5 lg:px-3 lg:py-2"
                      >
                        <span className="font-medium text-foreground">{child.title}</span>
                        <ArrowRight className="size-3 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-brand-ink lg:size-3.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}

          {tree
            .filter((section) => !section.children || section.children.length === 0)
            .map((section) => (
              <Link
                key={section.slug.join('/')}
                to={section.href as any}
                className="group flex items-center justify-between gap-3 rounded-lg border bg-card p-2.5 transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg lg:rounded-md lg:p-4"
              >
                <div>
                  <h3 className="text-sm font-semibold lg:text-base">{section.title}</h3>
                  <p className="mt-0.5 text-[10px] text-muted-foreground lg:text-xs">View page</p>
                </div>
                <ArrowRight className="size-3.5 shrink-0 text-brand-ink transition group-hover:translate-x-1 lg:size-4" />
              </Link>
            ))}

          <a
            href="https://github.com/mue/mue/tree/main/docs"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between gap-3 rounded-lg border border-dashed border-primary/30 bg-primary/5 p-2.5 transition hover:-translate-y-1 hover:border-primary/60 hover:bg-primary/10 hover:shadow-lg lg:rounded-md lg:p-4"
          >
            <div>
              <h3 className="text-sm font-semibold text-brand-ink lg:text-base">
                Contribute to docs
              </h3>
              <p className="mt-0.5 text-[10px] text-muted-foreground lg:text-xs">
                Help improve these pages by contributing on GitHub
              </p>
            </div>
            <FileEdit className="size-3.5 shrink-0 text-brand-ink transition group-hover:scale-110 lg:size-4" />
          </a>
        </div>
      </section>
    </DocsShell>
  );
}

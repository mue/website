import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { Camera, Monitor } from 'lucide-react';

import { DiscordIcon } from '@/app/components/BrandIcons';
import { Button } from '@/app/components/ui/Button';

import { PhotoShowcase } from './_components/PhotoShowcase';
import { SetupGallery } from './_components/SetupGallery';

export const metadata: Metadata = {
  alternates: { canonical: '/showcase' },
  title: 'Community Showcase | Mue',
  description: 'Explore community setups and the photography behind Mue backgrounds.',
};

const setups = {
  label: 'Setups',
  href: '/showcase' as const,
  icon: Monitor,
  id: 'share',
  action: 'Submit your setup',
  title: 'Share your setup',
  description: 'Made a tab you love? Send it in and it could be featured here.',
  steps: [
    ['Make it yours', 'Pick a photo pack, quotes and the widgets you want.'],
    ['Take a screenshot', 'Capture your whole new tab, full screen.'],
    ['Share it with us', 'Post it on our Discord with a line about your setup.'],
  ],
};

const photography = {
  label: 'Photography',
  href: '/showcase?view=photography' as const,
  icon: Camera,
  id: 'contribute',
  action: 'Submit a photo',
  title: 'Share your photography',
  description:
    'Help grow the Mue background collection. Every photo we publish carries your credit.',
  steps: [
    [
      'Choose a photo',
      'Pick an original photo you own the rights to, from a landscape to a street scene.',
    ],
    [
      'Check the resolution',
      'Use an image at least 1920 × 1080 pixels so it looks sharp on a full screen.',
    ],
    ['Send it to us', 'Get in touch on Discord or GitHub and tell us how to credit you.'],
  ],
};

async function ShowcaseContent({ searchParams }: { searchParams: Promise<{ view?: string }> }) {
  const showPhotos = (await searchParams).view === 'photography';
  const gallery = showPhotos ? photography : setups;

  return (
    <div className="mx-auto w-full max-w-7xl px-6 pt-16 pb-24 sm:pt-24 sm:pb-32 lg:px-12">
      <header className="mb-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h1 className="font-display text-[2.75rem] text-balance sm:text-6xl lg:text-7xl">
              Community showcase
            </h1>
            <p className="mt-5 max-w-2xl text-base text-pretty text-muted-foreground sm:text-lg">
              Explore how people set up their new tabs and meet the photographers behind Mue’s
              backgrounds.
            </p>
          </div>
          <Button asChild size="lg">
            <a href={`#${gallery.id}`}>{gallery.action}</a>
          </Button>
        </div>

        <nav aria-label="Showcase galleries" className="mt-8 flex gap-7 border-b border-border">
          {[setups, photography].map(({ label, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              scroll={false}
              aria-current={href === gallery.href ? 'page' : undefined}
              className="-mb-px inline-flex items-center gap-2 border-b-2 border-transparent py-3 font-semibold text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:border-brand aria-[current=page]:text-foreground"
            >
              <Icon className="size-4" aria-hidden="true" />
              {label}
            </Link>
          ))}
        </nav>
      </header>

      {showPhotos ? <PhotoShowcase /> : <SetupGallery />}

      <section
        id={gallery.id}
        aria-labelledby="share-title"
        className="mt-28 scroll-mt-24 rounded-xl bg-brand p-8 text-ink sm:mt-36 sm:p-14"
      >
        <h2 id="share-title" className="font-display text-[2.25rem] sm:text-5xl">
          {gallery.title}
        </h2>
        <p className="mt-4 max-w-xl text-lg text-ink/80">{gallery.description}</p>

        <ol className="mt-10 grid gap-6 sm:grid-cols-3">
          {gallery.steps.map(([title, body], i) => (
            <li key={title} className="border-t border-ink/25 pt-4">
              <span className="tabular text-sm font-semibold text-ink/70">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-2 font-bold">{title}</h3>
              <p className="mt-1 text-[0.9375rem] text-ink/80">{body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Button
            asChild
            size="lg"
            className="bg-ink text-white hover:bg-[color-mix(in_srgb,var(--ink)_80%,white)]"
          >
            <a href="https://discord.gg/zv8C9F8" target="_blank" rel="noreferrer">
              <DiscordIcon className="h-4 w-4" />
              Submit on Discord
            </a>
          </Button>
          {showPhotos && (
            <>
              <a
                href="https://github.com/mue/mue"
                target="_blank"
                rel="noreferrer"
                className="font-semibold underline underline-offset-4"
              >
                View on GitHub
              </a>
              <Link
                href="/docs/api/endpoints#images"
                className="font-semibold underline underline-offset-4"
              >
                Image API documentation
              </Link>
            </>
          )}
          <p className="text-[0.9375rem] text-ink/80">
            No Mue yet?{' '}
            <Link
              href="/download"
              className="font-semibold text-ink underline decoration-ink/40 underline-offset-4 hover:decoration-ink"
            >
              Download it
            </Link>{' '}
            or{' '}
            <Link
              href="/demo"
              className="font-semibold text-ink underline decoration-ink/40 underline-offset-4 hover:decoration-ink"
            >
              try the demo
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}

export default function ShowcasePage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto min-h-screen w-full max-w-7xl px-6 pt-16 pb-24 sm:pt-24 sm:pb-32 lg:px-12" />
      }
    >
      <ShowcaseContent searchParams={searchParams} />
    </Suspense>
  );
}

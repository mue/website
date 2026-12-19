import type { Metadata } from 'next';
import Link from 'next/link';
import { connection } from 'next/server';

import { DiscordIcon } from '@/components/brand-icons';
import { ShowcaseGallery } from '@/components/showcase/showcase-gallery';
import { Button } from '@/components/ui/button';

import { getShowcaseItems } from '@/lib/showcase';

export const metadata: Metadata = {
  title: 'Community Showcase | Mue',
  description: 'Discover beautiful Mue setups from our community.',
};

const DISCORD_URL = 'https://discord.gg/zv8C9F8';

const steps = [
  ['Make it yours', 'Pick a photo pack, quotes and the widgets you want.'],
  ['Take a screenshot', 'Capture your whole new tab, full screen.'],
  ['Share it with us', 'Post it on our Discord with a line about your setup.'],
] as const;

export default async function ShowcasePage() {
  // render per request so each visit features a different setup
  await connection();
  const items = getShowcaseItems();
  const pick = Math.floor(Math.random() * items.length);
  const ordered = [items[pick], ...items.filter((_, i) => i !== pick)];

  return (
    <div className="pb-24 sm:pb-32">
      <header className="mx-auto w-full max-w-7xl px-6 pt-20 pb-12 sm:pt-28 lg:px-12">
        <h1 className="font-display text-[2.75rem] text-balance sm:text-6xl lg:text-7xl">
          See Mue in action
        </h1>
        <p className="mt-6 max-w-2xl text-base text-pretty text-muted-foreground sm:text-lg">
          Setups made by people who use Mue every day, from minimal clocks to fully loaded
          dashboards.
        </p>
        <Button asChild size="lg" className="mt-8">
          <a href="#share">Submit your setup</a>
        </Button>
      </header>

      <ShowcaseGallery items={ordered} />

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-12">
        <section
          id="share"
          aria-labelledby="share-title"
          className="mt-28 scroll-mt-24 rounded-xl bg-brand p-8 text-ink sm:mt-36 sm:p-14"
        >
          <h2 id="share-title" className="font-display text-[2.25rem] sm:text-5xl">
            Share your setup
          </h2>
          <p className="mt-4 max-w-xl text-lg text-ink/80">
            Made a tab you love? Send it in and it could be featured here.
          </p>

          <ol className="mt-10 grid gap-6 sm:grid-cols-3">
            {steps.map(([title, body], i) => (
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
              <a href={DISCORD_URL} target="_blank" rel="noreferrer">
                <DiscordIcon className="h-4 w-4" />
                Submit on Discord
              </a>
            </Button>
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
    </div>
  );
}

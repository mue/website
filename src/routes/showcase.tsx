import { createFileRoute, Link } from '@tanstack/react-router';

import { FaDiscord } from 'react-icons/fa';

import { ShowcaseGallery } from '@/components/showcase/showcase-gallery';
import { Button } from '@/components/ui/button';

import { getShowcaseItems } from '@/lib/showcase';

export const Route = createFileRoute('/showcase')({
  loader: () => getShowcaseItems(),
  head: () => ({
    meta: [
      { title: 'Community Showcase | Mue' },
      { name: 'description', content: 'Discover beautiful Mue setups from our community.' },
    ],
  }),
  component: ShowcasePage,
});

const DISCORD_URL = 'https://discord.gg/zv8C9F8';

const steps = [
  ['Make it yours', 'Pick a photo pack, quotes and the widgets you want.'],
  ['Take a screenshot', 'Capture your whole new tab, full screen.'],
  ['Share it with us', 'Post it on our Discord with a line about your setup.'],
] as const;

function ShowcasePage() {
  const items = Route.useLoaderData();

  return (
    <div className="pb-24 sm:pb-32">
      <header className="mx-auto grid w-full max-w-7xl gap-8 px-6 pt-20 pb-12 sm:pt-28 lg:grid-cols-[1fr_auto] lg:items-end lg:px-12">
        <div>
          <p className="plate-caption tabular">
            Community showcase · {items.length} setups
          </p>
          <h1 className="mt-4 font-display text-[2.75rem] text-balance sm:text-6xl lg:text-7xl">
            See Mue in action
          </h1>
          <p className="mt-6 max-w-2xl text-base text-pretty text-muted-foreground sm:text-lg">
            Explore creative setups from our users. Each tab is a unique expression of how Mue can
            be customised to fit different aesthetics and workflows.
          </p>
        </div>
        <Button asChild size="lg" variant="outline">
          <a href="#share">Submit your setup</a>
        </Button>
      </header>

      <ShowcaseGallery items={items} />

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

          <Button
            asChild
            size="lg"
            className="mt-10 bg-ink text-white hover:bg-ink hover:brightness-125"
          >
            <a href={DISCORD_URL} target="_blank" rel="noreferrer">
              <FaDiscord className="h-4 w-4" />
              Submit on Discord
            </a>
          </Button>
        </section>

        <div className="mt-20 flex flex-wrap items-end justify-between gap-6 border-t border-border pt-8">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl">Feel inspired?</h2>
            <p className="mt-2 text-muted-foreground">
              Download Mue and create your own personalised new tab experience.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button asChild size="lg" variant="outline">
              <Link to="/demo">Try the demo</Link>
            </Button>
            <Button asChild size="lg" variant="brand">
              <Link to="/download">Download Mue</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';

import { Upload, Image as ImageIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { PhotoShowcase } from '@/components/photography/photo-showcase';

export const metadata: Metadata = {
  title: 'Photography Showcase | Mue',
  description: 'Discover stunning photography from talented creators around the world.',
};

export default function PhotographyPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32">
        <header className="mb-14 border-b border-border pb-10">
          <h1 className="font-display text-balance text-[2.75rem] text-foreground sm:text-6xl lg:text-7xl">
            Every tab tells a story
          </h1>

          <p className="mt-6 max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg">
            Behind every beautiful Mue background is a talented photographer capturing the world
            through their lens.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <Link href="#contribute">
                <Upload className="h-4 w-4" />
                Become a Contributor
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a
                href="https://docs.muetab.com/api/endpoints#images"
                target="_blank"
                rel="noreferrer"
              >
                <ImageIcon className="h-4 w-4" />
                API Documentation
              </a>
            </Button>
          </div>
        </header>

        <dl className="mb-16 grid gap-8 sm:grid-cols-3">
          {[
            ['Worldwide', 'From photographers across the globe'],
            ['Community Driven', 'Built by passionate creators'],
            ['Always Free', 'Open source and accessible to all'],
          ].map(([title, text]) => (
            <div key={title} className="border-t border-border pt-4">
              <dt className="font-display text-2xl">{title}</dt>
              <dd className="mt-2 text-muted-foreground">{text}</dd>
            </div>
          ))}
        </dl>

        <PhotoShowcase />

        <div id="contribute" className="mt-24 scroll-mt-24">
          <div className="rounded-xl bg-brand p-8 text-ink sm:p-14">
            <div className="max-w-3xl">
              <h2 className="font-display text-[2.25rem] sm:text-5xl">
                Share your vision with millions
              </h2>

              <p className="mt-4 text-lg text-ink/80">
                We&apos;re always looking for talented photographers to contribute to Mue&apos;s
                background collection.
              </p>

              <div className="mt-8 space-y-6">
                <div className="grid gap-4 text-left sm:grid-cols-2">
                  <div className="border-t border-ink/25 pt-4">
                    <h3 className="mb-3 font-bold">What we&apos;re looking for</h3>
                    <ul className="space-y-2 text-[0.9375rem] text-ink/85">
                      <li className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink"
                        />
                        <span>High-resolution images (minimum 1920x1080)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink"
                        />
                        <span>Original photography you own the rights to</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink"
                        />
                        <span>Landscapes, nature, urban scenes, and more</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink"
                        />
                        <span>Images that inspire focus and creativity</span>
                      </li>
                    </ul>
                  </div>

                  <div className="border-t border-ink/25 pt-4">
                    <h3 className="mb-3 font-bold">What you get</h3>
                    <ul className="space-y-2 text-[0.9375rem] text-ink/85">
                      <li className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink"
                        />
                        <span>Full photographer credit on every image</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink"
                        />
                        <span>Exposure to thousands of daily users</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink"
                        />
                        <span>Listed in our public API and documentation</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink"
                        />
                        <span>Join a community of creative contributors</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="border-t border-ink/30 pt-5">
                  <p className="text-[0.9375rem] text-ink/85">
                    <span className="font-semibold">Ready to contribute?</span> Get in touch with us
                    on{' '}
                    <a
                      href="https://discord.gg/zv8C9F8"
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold underline underline-offset-4"
                    >
                      Discord
                    </a>{' '}
                    or{' '}
                    <a
                      href="https://github.com/mue/mue"
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold underline underline-offset-4"
                    >
                      GitHub
                    </a>
                    .
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Button
                    asChild
                    size="lg"
                    className="bg-ink text-white hover:bg-[color-mix(in_srgb,var(--ink)_80%,white)]"
                  >
                    <a href="https://discord.gg/zv8C9F8" target="_blank" rel="noreferrer">
                      Join Discord Community
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="border-ink/40 hover:border-ink hover:bg-ink/5"
                  >
                    <a href="https://github.com/mue/mue" target="_blank" rel="noreferrer">
                      View on GitHub
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-wrap items-end justify-between gap-6 border-t border-border pt-8">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl">Experience these photos in Mue</h2>
            <p className="mt-2 text-muted-foreground">
              Download Mue and see beautiful photography with every new tab.
            </p>
          </div>
          <Button asChild size="lg">
            <Link href="/download">Download Mue</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

'use client';

import { popStyles } from '@mue/ui/motion-styles';
import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { Check, Copy, Link2, LoaderCircle, MonitorPlay } from 'lucide-react';

import { Field } from '@mue/ui/field';
import { Input } from '@mue/ui/input';
import { encodeSetup, pictureCode, readShare, ShareError, shareUrl } from '@mue/widget-kit/link';
import type { Setup } from '@mue/widget-kit/setup';

import { LogoMark } from '@/app/components/LogoMark';
import { SetupContents } from '@/app/components/mue/SetupContents';
import { SetupPicture } from '@/app/components/mue/SetupPicture';
import { Button } from '@/app/components/ui/Button';
import { openInMue } from '@/app/lib/open-in-mue';
import { describeShared, type PackIcons, type PackNames } from '@/app/lib/setup-words';

type Shared = { setup: Setup; code: string; leftOut: boolean } | { problem: ShareError['code'] };

const PROBLEMS: Record<ShareError['code'], [title: string, text: string]> = {
  empty: ['No setup here yet', 'Open a share link, or paste one below to see what’s in it.'],
  'not-a-link': [
    'This isn’t a Mue share link',
    'Share links start with share.muetab.com. Copy the whole link and paste it below.',
  ],
  broken: [
    'This link is broken',
    'A part of it is probably missing. Copy the whole link again and paste it below.',
  ],
  newer: [
    'This link is from a newer Mue',
    'This page can’t read it yet. Reload the page, or open the link in the newest version of Mue.',
  ],
  'too-long': [
    'This link is too long',
    'It isn’t a Mue share link, or something was added to it. Copy it again and paste it below.',
  ],
  'too-big': [
    'This link holds too much',
    'Ask the person who shared it to leave out some widgets.',
  ],
};

function read(text: string): Shared {
  try {
    const { setup, dropped } = readShare(text);

    if (!setup.look && !setup.widgets && !setup.packs) return { problem: 'empty' };

    return { setup, code: encodeSetup(setup), leftOut: dropped.length > 0 };
  } catch (error) {
    return { problem: error instanceof ShareError ? error.code : 'broken' };
  }
}

const listen = (changed: () => void) => {
  window.addEventListener('hashchange', changed);
  return () => window.removeEventListener('hashchange', changed);
};

const titleOf = (setup: Setup) => setup.name || describeShared(setup).title;

const addressWithCode = () => window.location.hash || window.location.href;

type Packs = { names: PackNames; icons: PackIcons };

export function SharePage(packs: Packs) {
  const address = useSyncExternalStore(listen, addressWithCode, () => null);
  const shared = useMemo(() => (address === null ? null : read(address)), [address]);
  const setup = shared && 'setup' in shared ? shared.setup : null;

  useEffect(() => {
    if (!setup) return;

    const title = `${describeShared(setup).title} | Mue`;
    const keepTitle = () => {
      if (document.title !== title) document.title = title;
    };

    const observer = new MutationObserver(keepTitle);

    keepTitle();
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [setup]);

  return (
    <div className="mx-auto w-full max-w-6xl px-6 pt-10 pb-24 sm:pt-16 lg:px-12">
      {!shared ? (
        <div className="grid min-h-[60vh] place-items-center" role="status">
          <LoaderCircle className="size-6 animate-spin text-muted-foreground motion-reduce:animate-none" />
          <span className="sr-only">Reading the link</span>
        </div>
      ) : 'problem' in shared ? (
        <Problem problem={shared.problem} />
      ) : (
        <SharedSetup {...shared} {...packs} />
      )}
    </div>
  );
}

function Problem({ problem }: { problem: ShareError['code'] }) {
  const [title, text] = PROBLEMS[problem];
  const [pasted, setPasted] = useState('');
  const [error, setError] = useState<string>();

  const paste = (value: string) => {
    setPasted(value);
    setError(undefined);
    if (!value.trim()) return;

    const next = read(value);
    if ('problem' in next) setError(PROBLEMS[next.problem][1].replace(' and paste it below', ''));
    else window.location.hash = next.code;
  };

  return (
    <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col justify-center">
      <span className="grid size-14 place-items-center rounded-2xl bg-muted text-brand-ink">
        <Link2 aria-hidden className="size-6" />
      </span>
      <h1 className="mt-6 font-display text-[2.25rem] text-balance sm:text-5xl">{title}</h1>
      <p className="mt-4 text-lg text-pretty text-muted-foreground">{text}</p>

      <div className="mt-8">
        <Field
          label="Share link"
          hint="What you paste is read in your browser and sent nowhere."
          error={error}
        >
          <Input
            value={pasted}
            onChange={({ target }) => paste(target.value)}
            placeholder="https://share.muetab.com/#…"
            autoComplete="off"
            spellCheck={false}
          />
        </Field>
      </div>

      <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        <Button asChild>
          <Link href="/download">Get Mue</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href={'/marketplace?type=preset_settings' as any}>Browse setups</Link>
        </Button>
      </div>
    </section>
  );
}

type Added = 'opened' | 'copied' | 'failed';

const ADDED: Record<Added, string> = {
  opened: 'Mue is open in a new tab, showing what will change.',
  copied: 'Link copied. In Mue 8, open Library, choose Add from a link and paste it.',
  failed:
    'Copy the link from the address bar, then open Library in Mue 8 and choose Add from a link.',
};

const copy = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
};

function SharedSetup({
  setup,
  code,
  leftOut,
  names,
  icons,
}: Extract<Shared, { setup: Setup }> & Packs) {
  const [added, setAdded] = useState<Added>();
  const [copied, setCopied] = useState(false);

  const title = titleOf(setup);
  const link = shareUrl(code, pictureCode(setup));
  const isWidget = !setup.look && (setup.widgets?.length ?? 0) === 1;

  const add = async () => {
    if (await openInMue(code)) setAdded('opened');
    else setAdded((await copy(link)) ? 'copied' : 'failed');
  };

  const copyLink = async () => {
    if (!(await copy(link))) return setAdded('failed');

    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <article className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-14">
      <div className="min-w-0">
        <p className="plate-caption">Shared with you</p>
        <h1 className="mt-2 font-display text-[2.25rem] text-balance wrap-anywhere sm:text-5xl">
          {title}
        </h1>

        <SetupPicture
          setup={setup}
          label={`How ${title} looks`}
          names={names}
          icons={icons}
          className="mt-8 overflow-hidden rounded-2xl ring-1 ring-border"
          eager
        />

        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <Button size="lg" onClick={add}>
            <LogoMark className="size-5" />
            Add to Mue
          </Button>
          <Button asChild size="lg" variant="outline">
            <a
              href={`https://demo.muetab.com/?nointro=true#/share/${code}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MonitorPlay />
              Try it in the demo
            </a>
          </Button>
          <Button size="lg" variant="outline" onClick={copyLink}>
            {copied ? <Check className={popStyles} /> : <Copy />}
            {copied ? 'Copied' : 'Copy link'}
          </Button>
        </div>

        <p aria-live="polite" className="mt-4 min-h-6 max-w-2xl text-[0.9375rem] text-foreground">
          {added && ADDED[added]}
        </p>

        <div className="mt-4 max-w-2xl space-y-3 text-[0.9375rem] text-muted-foreground">
          <p>
            {isWidget
              ? 'Mue adds this next to what you already have.'
              : 'Your notes, todos, name and location won’t change.'}
          </p>
          <p>
            What is in the widgets is an example. What someone chose to share with the link is read
            in your browser and never sent to us. Newer links also tell us the layout and look, so
            chats can show a picture of it.
          </p>
          {leftOut && (
            <p>
              Some of this link was left out, because this page doesn’t know it or it isn’t allowed
              in a link.
            </p>
          )}
        </div>

        <section className="mt-10 flex flex-col gap-5 rounded-xl bg-muted/60 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold">New to Mue?</h2>
            <p className="mt-1 text-[0.9375rem] text-muted-foreground">
              Mue is a free new tab page with photos, widgets and no tracking.
            </p>
          </div>
          <Button asChild variant="outline" className="shrink-0 max-sm:w-full">
            <Link href="/download">Get Mue</Link>
          </Button>
        </section>
      </div>

      <aside className="lg:sticky lg:top-24">
        <h2 className="mb-6 border-b border-border pb-4 text-2xl font-bold">What’s inside</h2>
        <SetupContents
          setup={setup}
          names={names}
          contentNote="Written by the person who shared this, not by Mue."
        />
      </aside>
    </article>
  );
}

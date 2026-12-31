'use client';

import { popStyles } from '@mue/ui/motion-styles';
import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import Link from '@/app/components/Link';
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
import { useI18n } from '@/app/lib/i18n/client';
import type { Translate } from '@/app/lib/i18n/translate';

type Shared = { setup: Setup; code: string; leftOut: boolean } | { problem: ShareError['code'] };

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

const titleOf = (setup: Setup, t: Translate) => setup.name || describeShared(setup, t).title;

const addressWithCode = () => window.location.hash || window.location.href;

type Packs = { names: PackNames; icons: PackIcons };

export function SharePage(packs: Packs) {
  const { t } = useI18n();
  const address = useSyncExternalStore(listen, addressWithCode, () => null);
  const shared = useMemo(() => (address === null ? null : read(address)), [address]);
  const setup = shared && 'setup' in shared ? shared.setup : null;

  useEffect(() => {
    if (!setup) return;

    const title = t('share.meta.page', { title: describeShared(setup, t).title });
    const keepTitle = () => {
      if (document.title !== title) document.title = title;
    };

    const observer = new MutationObserver(keepTitle);

    keepTitle();
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [setup, t]);

  return (
    <div className="mx-auto w-full max-w-6xl px-6 pt-10 pb-24 sm:pt-16 lg:px-12">
      {!shared ? (
        <div className="grid min-h-[60vh] place-items-center" role="status">
          <LoaderCircle className="size-6 animate-spin text-muted-foreground motion-reduce:animate-none" />
          <span className="sr-only">{t('share.reading')}</span>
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
  const { t } = useI18n();
  const [pasted, setPasted] = useState('');
  const [error, setError] = useState<string>();

  const paste = (value: string) => {
    setPasted(value);
    setError(undefined);
    if (!value.trim()) return;

    const next = read(value);
    if ('problem' in next) setError(t(`share.problems.${next.problem}.error`));
    else window.location.hash = next.code;
  };

  return (
    <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col justify-center">
      <span className="grid size-14 place-items-center rounded-2xl bg-muted text-brand-ink">
        <Link2 aria-hidden className="size-6" />
      </span>
      <h1 className="mt-6 font-display text-[2.25rem] text-balance sm:text-5xl">
        {t(`share.problems.${problem}.title`)}
      </h1>
      <p className="mt-4 text-lg text-pretty text-muted-foreground">
        {t(`share.problems.${problem}.text`)}
      </p>

      <div className="mt-8">
        <Field label={t('share.link_label')} hint={t('share.link_hint')} error={error}>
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
          <Link href="/download">{t('share.get')}</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/marketplace?type=preset_settings">{t('share.browse')}</Link>
        </Button>
      </div>
    </section>
  );
}

type Added = 'opened' | 'copied' | 'failed';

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
  const { t } = useI18n();
  const [added, setAdded] = useState<Added>();
  const [copied, setCopied] = useState(false);

  const title = titleOf(setup, t);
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
        <p className="plate-caption">{t('share.with_you')}</p>
        <h1 className="mt-2 font-display text-[2.25rem] text-balance wrap-anywhere sm:text-5xl">
          {title}
        </h1>

        <SetupPicture
          setup={setup}
          label={t('share.looks', { title })}
          names={names}
          icons={icons}
          className="mt-8 overflow-hidden rounded-2xl ring-1 ring-border"
          eager
        />

        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <Button size="lg" onClick={add}>
            <LogoMark className="size-5" />
            {t('share.add')}
          </Button>
          <Button asChild size="lg" variant="outline">
            <a
              href={`https://demo.muetab.com/?nointro=true#/share/${code}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MonitorPlay />
              {t('share.demo')}
            </a>
          </Button>
          <Button size="lg" variant="outline" onClick={copyLink}>
            {copied ? <Check className={popStyles} /> : <Copy />}
            {copied ? t('share.copied') : t('share.copy')}
          </Button>
        </div>

        <p aria-live="polite" className="mt-4 min-h-6 max-w-2xl text-[0.9375rem] text-foreground">
          {added && t(`share.added.${added}`)}
        </p>

        <div className="mt-4 max-w-2xl space-y-3 text-[0.9375rem] text-muted-foreground">
          <p>{isWidget ? t('share.beside') : t('share.kept')}</p>
          <p>{t('share.privacy')}</p>
          {leftOut && <p>{t('share.left_out')}</p>}
        </div>

        <section className="mt-10 flex flex-col gap-5 rounded-xl bg-muted/60 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold">{t('share.new.title')}</h2>
            <p className="mt-1 text-[0.9375rem] text-muted-foreground">
              {t('share.new.description')}
            </p>
          </div>
          <Button asChild variant="outline" className="shrink-0 max-sm:w-full">
            <Link href="/download">{t('share.get')}</Link>
          </Button>
        </section>
      </div>

      <aside className="lg:sticky lg:top-24">
        <h2 className="mb-6 border-b border-border pb-4 text-2xl font-bold">{t('share.inside')}</h2>
        <SetupContents setup={setup} names={names} contentNote={t('share.written_by')} />
      </aside>
    </article>
  );
}

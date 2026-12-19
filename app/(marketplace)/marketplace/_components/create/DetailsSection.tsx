'use client';

import { useState } from 'react';
import { X } from 'lucide-react';

import { Input } from '@/app/components/ui/Input';
import { Textarea } from '@/app/components/ui/Textarea';
import { cn } from '@/app/lib/utils';

import { Field, Section, useFieldEvents } from './Field';
import { CreatorImageLightbox } from './CreatorImageLightbox';
import type { Draft } from './types';

type DetailsSectionProps = {
  draft: Draft;
  onChange: (patch: Partial<Draft>) => void;
};

/** A small look at an image URL, so a broken link shows before it ships. */
function UrlThumb({ url, square, onOpen }: { url: string; square?: boolean; onOpen?: () => void }) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const failed = failedUrl === url;

  return (
    <button
      type="button"
      onClick={onOpen}
      disabled={!url || failed || !onOpen}
      aria-label={url ? 'Open image preview' : 'No image URL'}
      className={cn(
        'group grid shrink-0 cursor-zoom-in place-items-center overflow-hidden rounded-lg bg-muted ring-1 ring-border transition-[box-shadow,opacity,transform] duration-200 hover:ring-foreground/40 focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed',
        square ? 'size-9' : 'h-9 w-14',
      )}
    >
      {url && !failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={url}
          src={url}
          alt=""
          className="h-full w-full object-cover transition-transform duration-300 ease-out-expo group-hover:scale-105"
          onError={() => setFailedUrl(url)}
        />
      ) : (
        <span className="text-[10px] font-medium text-muted-foreground">
          {failed ? 'Broken' : ''}
        </span>
      )}
    </button>
  );
}

function KeywordsInput({
  keywords,
  onChange,
}: {
  keywords: string[];
  onChange: (k: string[]) => void;
}) {
  const [text, setText] = useState('');
  const events = useFieldEvents('keywords');

  const commit = (raw: string) => {
    const added = raw
      .split(',')
      .map((k) => k.trim().toLowerCase())
      .filter((k) => k && !keywords.includes(k));
    if (added.length) onChange([...keywords, ...new Set(added)]);
    setText('');
  };

  return (
    <div
      className={cn(
        'flex min-h-9 flex-wrap items-center gap-1.5 rounded-md border border-input px-2 py-1.5 shadow-xs transition-[color,box-shadow] dark:bg-input/30',
        'focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50',
      )}
    >
      {keywords.map((k) => (
        <span
          key={k}
          className="inline-flex items-center gap-1 rounded-full bg-secondary py-0.5 pr-1 pl-2.5 text-xs font-medium"
        >
          {k}
          <button
            type="button"
            onClick={() => onChange(keywords.filter((x) => x !== k))}
            aria-label={`Remove keyword ${k}`}
            className="grid size-4 place-items-center rounded-full text-muted-foreground hover:bg-foreground/10 hover:text-foreground"
          >
            <X className="size-3" />
          </button>
        </span>
      ))}
      <input
        {...events}
        value={text}
        onChange={(e) => {
          if (e.target.value.includes(',')) commit(e.target.value);
          else setText(e.target.value);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            commit(text);
          } else if (e.key === 'Backspace' && !text && keywords.length) {
            onChange(keywords.slice(0, -1));
          }
        }}
        onBlur={() => {
          commit(text);
          events.onBlur();
        }}
        placeholder={keywords.length ? 'Add another' : 'mountains, sunrise, calm'}
        className="h-6 min-w-24 flex-1 bg-transparent px-1 text-base outline-none placeholder:text-muted-foreground md:text-sm"
      />
    </div>
  );
}

export function DetailsSection({ draft, onChange }: DetailsSectionProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const name = useFieldEvents('name');
  const description = useFieldEvents('description');
  const author = useFieldEvents('author');
  const version = useFieldEvents('version');
  const icon = useFieldEvents('icon_url');
  const screenshot = useFieldEvents('screenshot_url');
  const language = useFieldEvents('language');
  const lightboxImages = [
    ...(draft.icon_url.trim()
      ? [{ src: draft.icon_url.trim(), alt: `${draft.name.trim() || 'Pack'} icon` }]
      : []),
    ...(draft.screenshot_url.trim()
      ? [{ src: draft.screenshot_url.trim(), alt: `${draft.name.trim() || 'Pack'} screenshot` }]
      : []),
  ];

  return (
    <>
      <Section title="Listing">
        <Field path="name" label="Name">
          <Input
            {...name}
            value={draft.name}
            onChange={(e) => onChange({ name: e.target.value })}
            placeholder={
              draft.type === 'photos'
                ? 'Coastal Mornings'
                : draft.type === 'quotes'
                  ? 'Lines from Stoic Letters'
                  : 'Quiet Dark'
            }
            autoComplete="off"
          />
        </Field>

        <Field
          path="description"
          label="Description"
          hint="Shown on the pack’s page. Say what’s in it and where it comes from."
        >
          <Textarea
            {...description}
            value={draft.description}
            onChange={(e) => onChange({ description: e.target.value })}
            rows={3}
            className="min-h-[76px] resize-y"
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_9rem]">
          <Field
            path="author"
            label="Author"
            hint="Your name or handle, as the marketplace credits you."
          >
            <Input
              {...author}
              value={draft.author}
              onChange={(e) => onChange({ author: e.target.value })}
              autoComplete="nickname"
            />
          </Field>
          <Field path="version" label="Version">
            <Input
              {...version}
              value={draft.version}
              onChange={(e) => onChange({ version: e.target.value })}
              inputMode="decimal"
              className="tabular"
            />
          </Field>
        </div>

        <Field
          path="icon_url"
          label="Icon URL"
          optional={draft.type !== 'photos'}
          hint="A square image, 256 px or more."
        >
          <div className="flex items-center gap-2">
            <Input
              {...icon}
              type="url"
              value={draft.icon_url}
              onChange={(e) => onChange({ icon_url: e.target.value })}
              placeholder="https://"
            />
            <UrlThumb
              url={draft.icon_url.trim()}
              square
              onOpen={() => {
                setLightboxIndex(0);
                setLightboxOpen(true);
              }}
            />
          </div>
        </Field>

        <Field
          path="screenshot_url"
          label="Screenshot URL"
          optional
          hint="Mue with your pack in use. It leads the pack’s page."
        >
          <div className="flex items-center gap-2">
            <Input
              {...screenshot}
              type="url"
              value={draft.screenshot_url}
              onChange={(e) => onChange({ screenshot_url: e.target.value })}
              placeholder="https://"
            />
            <UrlThumb
              url={draft.screenshot_url.trim()}
              onOpen={() => {
                setLightboxIndex(draft.icon_url.trim() ? 1 : 0);
                setLightboxOpen(true);
              }}
            />
          </div>
        </Field>

        <div
          className={cn(
            'grid gap-5',
            draft.type === 'quotes' && 'sm:grid-cols-[minmax(0,1fr)_9rem]',
          )}
        >
          <Field
            path="keywords"
            label="Keywords"
            hint="Press Enter or type a comma after each one."
          >
            <KeywordsInput
              keywords={draft.keywords}
              onChange={(keywords) => onChange({ keywords })}
            />
          </Field>
          {draft.type === 'quotes' && (
            <Field path="language" label="Language" hint="A code, like en or de.">
              <Input
                {...language}
                value={draft.language}
                onChange={(e) => onChange({ language: e.target.value })}
                autoComplete="off"
                spellCheck={false}
              />
            </Field>
          )}
        </div>
      </Section>
      <CreatorImageLightbox
        open={lightboxOpen}
        images={lightboxImages}
        index={lightboxIndex}
        onIndexChange={setLightboxIndex}
        onClose={() => setLightboxOpen(false)}
      />
    </>
  );
}

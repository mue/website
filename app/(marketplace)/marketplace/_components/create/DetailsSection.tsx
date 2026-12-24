'use client';

import { useState } from 'react';
import { X } from 'lucide-react';

import { Select } from '@mue/ui/select';
import { ICON_NAMES } from '@mue/widget-kit/recipe';
import { WidgetIcon } from '@mue/widget-kit/view';

import { Input } from '@/app/components/ui/Input';
import { Textarea } from '@/app/components/ui/Textarea';
import { shownPhoto } from '@/app/lib/image-size';
import { cn } from '@/app/lib/utils';

import { Field, Section, fieldId, useFieldEvents } from './Field';
import { CreatorImageLightbox } from './CreatorImageLightbox';
import type { Draft, WidgetDraft } from './types';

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
        // oxlint-disable-next-line nextjs/no-img-element
        <img
          key={url}
          src={shownPhoto(url)}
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
        'flex min-h-9 flex-wrap items-center gap-1.5 rounded-(--radius-control) bg-muted px-2 py-1.5 ring-1 ring-transparent transition-shadow duration-150 hover:ring-border',
        'focus-within:ring-2 focus-within:ring-ring',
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

const iconLabel = (name: string) => {
  const words = name.replace(/-\d+$/, '').replace(/-/g, ' ');
  return words.charAt(0).toUpperCase() + words.slice(1);
};

const ICONS = ICON_NAMES.map((name) => ({
  value: name as string,
  label: iconLabel(name),
  icon: <WidgetIcon name={name} />,
}));

function IconFields({
  widget,
  onChange,
}: {
  widget: WidgetDraft;
  onChange: (widget: WidgetDraft) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-5">
      <Field path="icon" label="Icon">
        <Select
          label="Icon"
          value={widget.icon}
          onChange={(icon) => onChange({ ...widget, icon })}
          options={ICONS}
        />
      </Field>
      <Field path="colour" label="Colour">
        <input
          type="color"
          id={fieldId('colour')}
          value={widget.colour}
          onChange={(e) => onChange({ ...widget, colour: e.target.value })}
          className="h-(--size-control) w-full cursor-pointer rounded-(--radius-control) bg-muted p-1.5 ring-1 ring-transparent hover:ring-border [&::-webkit-color-swatch]:rounded-md [&::-webkit-color-swatch]:border-0 [&::-webkit-color-swatch-wrapper]:p-0"
        />
      </Field>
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
                  : draft.type === 'settings'
                    ? 'Quiet Dark'
                    : 'Cat fact'
            }
            autoComplete="off"
          />
        </Field>

        <Field
          path="description"
          label="Description"
          hint="Shown on its page. Say what it is and where it comes from."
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

        {draft.type === 'widget' ? (
          <IconFields widget={draft.widget} onChange={(widget) => onChange({ widget })} />
        ) : (
          <>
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

            <Field path="screenshot_url" label="Screenshot URL" optional hint="Mue with it in use.">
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
          </>
        )}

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

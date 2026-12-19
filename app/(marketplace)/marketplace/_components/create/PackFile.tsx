'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

import { CopyButton } from '@/app/components/ui/CopyButton';
import { PackCover } from '@/app/(marketplace)/marketplace/_components/PackCover';
import { PackSwatch } from '@/app/(marketplace)/marketplace/_components/PackSwatch';
import type { MarketplaceItemDetail } from '@/app/lib/marketplace';
import { cn } from '@/app/lib/utils';

import { CreatorImageLightbox } from './CreatorImageLightbox';
import { TYPE_FOLDERS, TYPE_NOUNS, isUnder, packFileName, type FileLine, type Issue } from './pack';
import type { Draft } from './types';

type PackFileProps = {
  draft: Draft;
  pack: Record<string, unknown>;
  lines: FileLine[];
  text: string;
  issues: Issue[];
  /** The field being edited, as a path; its lines light up. */
  activePath: string | null;
  onJump: (path: string) => void;
};

/** Quiet colouring: keys recede, values read. */
function LineText({ text }: { text: string }) {
  const match = /^(\s*)("(?:[^"\\]|\\.)*")(:\s)?(.*)$/.exec(text);
  if (!match) return <span className="text-muted-foreground">{text}</span>;
  const [, pad, first, colon, rest] = match;
  if (!colon) return <span>{text}</span>;
  return (
    <>
      {pad}
      <span className="text-muted-foreground">{first}</span>
      <span className="text-muted-foreground">{colon}</span>
      <span className={cn(/^"/.test(rest) && 'text-foreground')}>{rest}</span>
    </>
  );
}

function FileView({ draft, lines, text, issues, activePath, onJump }: Omit<PackFileProps, 'pack'>) {
  const scroller = useRef<HTMLDivElement>(null);
  // long URLs wrap rather than scroll sideways

  // each issue marks the first line written for its field
  const marks = useMemo(() => {
    const byLine = new Map<number, Issue>();
    for (const issue of issues) {
      const at = lines.findIndex((l) => isUnder(l.path, issue.path));
      if (at < 0) continue;
      const held = byLine.get(at);
      if (!held || (held.level === 'warning' && issue.level === 'error')) byLine.set(at, issue);
    }
    return byLine;
  }, [issues, lines]);

  // keep the field being edited in view inside the file, without moving the page
  useEffect(() => {
    if (!activePath || !scroller.current) return;
    const el = scroller.current.querySelector<HTMLElement>('[data-active="true"]');
    if (!el) return;
    const box = scroller.current;
    const top = el.offsetTop - box.offsetTop;
    if (top < box.scrollTop + 24 || top > box.scrollTop + box.clientHeight - 48) {
      box.scrollTo({ top: Math.max(0, top - box.clientHeight / 3), behavior: 'smooth' });
    }
  }, [activePath]);

  const firstActive = activePath ? lines.findIndex((l) => isUnder(l.path, activePath)) : -1;

  return (
    <>
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2.5">
        <p className="min-w-0 truncate font-mono text-[12px] text-muted-foreground">
          data/{TYPE_FOLDERS[draft.type]}/
          <span className="text-foreground">{packFileName(draft.name)}</span>
        </p>
        <CopyButton text={text} size="sm" variant="ghost" showText className="h-7 shrink-0" />
      </div>
      <div
        ref={scroller}
        className="min-h-0 flex-1 overflow-auto py-3 font-mono text-[12.5px] leading-[1.6]"
      >
        <ol>
          {lines.map((line, i) => {
            const active = activePath !== null && isUnder(line.path, activePath);
            const mark = marks.get(i);
            return (
              <li
                key={i}
                data-active={i === firstActive || undefined}
                onClick={() => line.path && onJump(line.path)}
                className={cn(
                  'flex cursor-default pr-4 transition-colors duration-300',
                  line.path && 'cursor-pointer hover:bg-foreground/[0.03]',
                  active && 'bg-primary/12 hover:bg-primary/15',
                )}
              >
                <span
                  aria-hidden
                  className="tabular flex h-[1.6em] w-12 shrink-0 items-center justify-end gap-1.5 pr-3 text-muted-foreground/60 select-none"
                >
                  {mark && (
                    <span
                      title={mark.message}
                      className={cn(
                        'size-1.5 rounded-full',
                        mark.level === 'error' ? 'bg-destructive' : 'bg-chart-2',
                      )}
                    />
                  )}
                  {i + 1}
                </span>
                <span className="min-w-0 whitespace-pre-wrap break-all">
                  <LineText text={line.text} />
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </>
  );
}

function ListingView({ draft, pack }: { draft: Draft; pack: Record<string, unknown> }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const name = draft.name.trim() || 'Untitled pack';
  const detail = {
    photos: (pack.photos as Array<{ url: { default: string } }> | undefined) ?? [],
    quotes: pack.quotes,
    settings: pack.settings,
  } as unknown as MarketplaceItemDetail;
  const lightboxImages = [
    ...(draft.screenshot_url.trim()
      ? [{ src: draft.screenshot_url.trim(), alt: `${name} screenshot` }]
      : []),
    ...draft.photos
      .filter((photo) => photo.url.trim())
      .map((photo) => ({
        src: photo.url.trim(),
        alt: photo.location.trim() || photo.photographer.trim() || `${name} photo`,
      })),
  ];
  const openLightbox = () => {
    if (!lightboxImages.length) return;
    setLightboxIndex(0);
    setLightboxOpen(true);
  };

  return (
    <>
      <div className="min-h-0 flex-1 overflow-auto">
        <button
          type="button"
          onClick={openLightbox}
          disabled={!lightboxImages.length}
          aria-label="Open listing image preview"
          className="block w-full cursor-zoom-in disabled:cursor-not-allowed"
        >
          <PackCover
            key={`${draft.type}-${draft.screenshot_url}`}
            name={name}
            iconUrl={draft.icon_url.trim() || undefined}
            detail={detail}
            screenshotUrl={draft.screenshot_url.trim() || undefined}
            className="aspect-[16/10] w-full"
            large
          />
        </button>
        <div className="flex flex-col gap-4 p-5">
          <div className="flex items-center gap-3.5">
            <PackSwatch
              key={draft.icon_url}
              name={name}
              iconUrl={draft.icon_url.trim() || undefined}
              className="size-12 text-base"
            />
            <div className="min-w-0">
              <p className="truncate text-lg font-bold tracking-tight">{name}</p>
              <p className="truncate text-sm text-muted-foreground">
                {TYPE_NOUNS[draft.type]}
                {draft.author.trim() && <> by {draft.author.trim()}</>}
              </p>
            </div>
          </div>
          {draft.description.trim() ? (
            <p className="text-sm leading-relaxed text-pretty whitespace-pre-line text-muted-foreground">
              {draft.description.trim()}
            </p>
          ) : (
            <p className="text-sm text-muted-foreground/70 italic">No description yet.</p>
          )}
          {draft.keywords.length > 0 && (
            <ul className="flex flex-wrap gap-1.5">
              {draft.keywords.map((k) => (
                <li
                  key={k}
                  className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-muted-foreground"
                >
                  {k}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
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

/** The right half of the creator: the file being written, or the listing it makes. */
export function PackFile(props: PackFileProps) {
  const [view, setView] = useState<'file' | 'listing'>('file');

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden rounded-xl bg-card ring-1 ring-border">
      <div
        role="tablist"
        aria-label="Pack view"
        className="flex gap-1 border-b border-border p-1.5"
      >
        {(
          [
            ['file', 'Pack file'],
            ['listing', 'Listing'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            role="tab"
            type="button"
            aria-selected={view === id}
            aria-controls={`pack-view-${id}`}
            onClick={() => setView(id)}
            className={cn(
              'h-8 rounded-lg px-3 text-sm font-medium transition-colors',
              view === id
                ? 'bg-secondary text-foreground'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {label}
          </button>
        ))}
      </div>
      <div id={`pack-view-${view}`} role="tabpanel" className="flex min-h-0 flex-1 flex-col">
        {view === 'file' ? (
          <FileView {...props} />
        ) : (
          <ListingView draft={props.draft} pack={props.pack} />
        )}
      </div>
    </div>
  );
}

'use client';

import { glideStyles, useGlide } from '@mue/ui/motion';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  FileUp,
  Image as ImageIcon,
  LayoutGrid,
  Quote as QuoteIcon,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/app/components/ui/AlertDialog';
import { Button } from '@/app/components/ui/Button';
import { Skeleton } from '@/app/components/ui/Skeleton';
import { MarketplaceBreadcrumb } from '@/app/[locale]/(marketplace)/marketplace/_components/MarketplaceBreadcrumb';
import { DetailsSection } from '@/app/[locale]/(marketplace)/marketplace/_components/create/DetailsSection';
import {
  CreatorContext,
  fieldId,
} from '@/app/[locale]/(marketplace)/marketplace/_components/create/Field';
import { PackFile } from '@/app/[locale]/(marketplace)/marketplace/_components/create/PackFile';
import { PhotoGrid } from '@/app/[locale]/(marketplace)/marketplace/_components/create/PhotoGrid';
import { QuoteList } from '@/app/[locale]/(marketplace)/marketplace/_components/create/QuoteList';
import { ReadinessBar } from '@/app/[locale]/(marketplace)/marketplace/_components/create/ReadinessBar';
import { SetupSection } from '@/app/[locale]/(marketplace)/marketplace/_components/create/SetupSection';
import { WidgetPane } from '@/app/[locale]/(marketplace)/marketplace/_components/create/WidgetPane';
import { WidgetSection } from '@/app/[locale]/(marketplace)/marketplace/_components/create/WidgetSection';
import {
  REVEAL_EVENT,
  TYPE_NOUNS,
  buildPack,
  checkPack,
  emptyDraft,
  isUnder,
  packFileName,
  packLines,
  readFile,
  submitTarget,
} from '@/app/[locale]/(marketplace)/marketplace/_components/create/pack';
import type {
  AddonType,
  Draft,
  WidgetDraft,
} from '@/app/[locale]/(marketplace)/marketplace/_components/create/types';
import { cn } from '@/app/lib/utils';

const STORAGE_KEY = 'mue-creator-draft';

const TYPES: Array<{ type: AddonType; icon: typeof ImageIcon; hint: string }> = [
  { type: 'widget', icon: LayoutGrid, hint: 'No code needed' },
  { type: 'settings', icon: SlidersHorizontal, hint: 'Looks and layout' },
  { type: 'photos', icon: ImageIcon, hint: 'Backgrounds, credited' },
  { type: 'quotes', icon: QuoteIcon, hint: 'Lines, attributed' },
];

function loadDraft(): Draft | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? { ...emptyDraft(), ...JSON.parse(saved) } : null;
  } catch {
    return null;
  }
}

function saveFile(text: string, name: string) {
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  URL.revokeObjectURL(url);
}

export function CreateAddonPage() {
  const glide = useGlide();
  const [draft, setDraft] = useState<Draft>(() => emptyDraft());
  const [loaded, setLoaded] = useState(false);

  const [activePath, setActivePath] = useState<string | null>(null);

  const [touched, setTouched] = useState<Set<string>>(() => new Set());
  const [showAll, setShowAll] = useState(false);

  const [submitted, setSubmitted] = useState<'prefilled' | 'upload' | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);

  useEffect(() => {
    const saved = loadDraft();
    if (saved) setDraft(saved);
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // storage full or blocked: the draft still lives on the page, and Download keeps it
    }
  }, [draft, loaded]);

  const update = useCallback((patch: Partial<Draft>) => {
    setDraft((d) => ({ ...d, ...patch }));
    setSubmitted(null);
  }, []);

  const updateWidget = useCallback((patch: Partial<WidgetDraft>) => {
    setDraft((d) => ({ ...d, widget: { ...d.widget, ...patch } }));
  }, []);

  const pack = useMemo(() => buildPack(draft), [draft]);
  const lines = useMemo(() => packLines(pack), [pack]);
  const text = useMemo(() => `${lines.map((l) => l.text).join('\n')}\n`, [lines]);
  const issues = useMemo(() => checkPack(draft), [draft]);

  const context = useMemo(
    () => ({
      issueAt: (path: string) =>
        showAll || touched.has(path) ? issues.find((i) => i.path === path) : undefined,
      issuesUnder: (path: string) => issues.filter((i) => isUnder(i.path, path)),
      focusPath: setActivePath,
      blurPath: (path: string) => setTouched((t) => (t.has(path) ? t : new Set(t).add(path))),
    }),
    [issues, showAll, touched],
  );

  const jump = useCallback((path: string) => {
    window.dispatchEvent(new CustomEvent(REVEAL_EVENT, { detail: path }));

    requestAnimationFrame(() => {
      const parts = path.split('.');

      while (parts.length) {
        const id = fieldId(parts.join('.'));
        const el = document.getElementById(id) ?? document.getElementById(`${id}-issue`);

        if (el) {
          el.scrollIntoView({ block: 'center', behavior: 'smooth' });
          if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
            el.focus({ preventScroll: true });
          }

          setActivePath(parts.join('.'));
          return;
        }

        parts.pop();
      }
    });
  }, []);

  const showNext = () => {
    setShowAll(true);

    const ordered = [...issues].sort(
      (a, b) => Number(a.level === 'warning') - Number(b.level === 'warning'),
    );

    const current = ordered.findIndex((i) => i.path === activePath);
    const next = ordered[(current + 1) % ordered.length];

    if (next) jump(next.path);
  };

  const openFile = async (file: File) => {
    setFileError(null);
    try {
      const next = readFile(JSON.parse(await file.text()));
      if (!next) throw new Error();

      setDraft(next);
      setTouched(new Set());
      setShowAll(false);
      setSubmitted(null);
    } catch {
      setFileError(
        `${file.name} isn’t something from the marketplace. To share your setup, choose Setup and paste your share link.`,
      );
    }
  };

  const pickFile = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,application/json';
    input.onchange = () => input.files?.[0] && openFile(input.files[0]);
    input.click();
  };

  const startOver = () => {
    setDraft(emptyDraft(draft.type));
    setTouched(new Set());
    setShowAll(false);
    setSubmitted(null);
    setActivePath(null);
    setFileError(null);
  };

  const download = () => saveFile(text, packFileName(draft.name));

  const submit = () => {
    const target = submitTarget(draft, text);
    if (!target.prefilled) download();

    window.open(target.url, '_blank', 'noopener');
    setSubmitted(target.prefilled ? 'prefilled' : 'upload');
  };

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 pt-10 lg:px-8 embed:px-4 embed:pt-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <MarketplaceBreadcrumb type="create" />
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={pickFile}>
            <FileUp />
            Open file
          </Button>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="ghost" size="sm" disabled={!loaded}>
                <RotateCcw />
                Start over
              </Button>
            </AlertDialogTrigger>

            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Start again?</AlertDialogTitle>
                <AlertDialogDescription>
                  This clears the draft saved in this browser. Download the file first if you want
                  to keep it.
                </AlertDialogDescription>
              </AlertDialogHeader>

              <AlertDialogFooter>
                <AlertDialogCancel>Keep editing</AlertDialogCancel>
                <AlertDialogAction onClick={startOver}>Clear draft</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>

      <header className="mt-8 flex flex-col gap-3 embed:mt-4">
        <h1 className="font-display text-[2.25rem] sm:text-5xl">Make something for Mue</h1>
        <p className="max-w-[60ch] text-muted-foreground">
          Make a widget, setup, photo pack or quote pack for the marketplace. Your draft saves in
          this browser as you go.
        </p>
      </header>

      {fileError && (
        <p
          role="alert"
          className="mt-6 rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive ring-1 ring-destructive/30"
        >
          {fileError}
        </p>
      )}

      <div
        role="radiogroup"
        aria-label="What to make"
        className="isolate mt-8 grid grid-cols-2 gap-1 sm:grid-cols-4 self-start rounded-xl bg-secondary p-1 ring-1 ring-border max-sm:self-stretch"
      >
        {TYPES.map(({ type, icon: Icon, hint }) => {
          const on = draft.type === type;

          return (
            <button
              key={type}
              type="button"
              role="radio"
              aria-checked={on}
              disabled={!loaded}
              onClick={() => update({ type })}
              className={cn(
                'relative flex items-center gap-2.5 rounded-lg px-3.5 py-2 text-left transition-colors duration-200 sm:min-w-40',
                on ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {on && (
                <span
                  ref={glide}
                  aria-hidden
                  data-glide
                  className={cn(
                    glideStyles,
                    'inset-0 -z-1 rounded-lg bg-card shadow-[0_1px_3px_rgba(0,0,0,0.12)] ring-1 ring-border',
                  )}
                />
              )}

              <Icon className={cn('size-4 shrink-0', on && 'text-brand-ink')} aria-hidden />
              <span className="flex min-w-0 flex-col">
                <span className="truncate text-sm font-semibold">{TYPE_NOUNS[type]}</span>
                <span className="truncate text-xs text-muted-foreground max-sm:hidden">{hint}</span>
              </span>
            </button>
          );
        })}
      </div>

      {!loaded ? (
        <div className="mt-8 grid flex-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
          <div className="flex flex-col gap-4">
            <Skeleton className="h-6 w-28" />
            <Skeleton className="h-9 w-full" />
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-9 w-full" />
          </div>
          <Skeleton className="h-[28rem] rounded-xl" />
        </div>
      ) : (
        <CreatorContext.Provider value={context}>
          <div className="mt-8 grid flex-1 grid-cols-[minmax(0,1fr)] items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-10">
            <div className="flex min-w-0 flex-col gap-10">
              {draft.type === 'widget' && <WidgetSection draft={draft} onChange={update} />}
              {draft.type === 'settings' && <SetupSection draft={draft} onChange={update} />}

              <div className="not-first:border-t not-first:border-border not-first:pt-8">
                <DetailsSection draft={draft} onChange={update} />
              </div>

              {draft.type === 'photos' && (
                <div className="border-t border-border pt-8">
                  <PhotoGrid photos={draft.photos} onChange={(photos) => update({ photos })} />
                </div>
              )}
              {draft.type === 'quotes' && (
                <div className="border-t border-border pt-8">
                  <QuoteList quotes={draft.quotes} onChange={(quotes) => update({ quotes })} />
                </div>
              )}

              <ReadinessBar
                issues={issues}
                onShowNext={showNext}
                onDownload={download}
                onSubmit={submit}
                submitted={submitted}
                onDismissSubmitted={() => setSubmitted(null)}
              />
            </div>

            <div
              className={cn(
                'lg:sticky',
                draft.type === 'widget' ? 'max-lg:order-first' : 'h-[30rem]',
                'lg:top-20 lg:mb-4 lg:h-[calc(100dvh-6rem)] embed:lg:top-4 embed:lg:h-[calc(100dvh-2rem)]',
              )}
            >
              {draft.type === 'widget' ? (
                <WidgetPane widget={draft.widget} onChange={updateWidget} />
              ) : (
                <PackFile
                  draft={draft}
                  pack={pack}
                  lines={lines}
                  text={text}
                  issues={issues}
                  activePath={activePath}
                  onJump={jump}
                />
              )}
            </div>
          </div>
        </CreatorContext.Provider>
      )}
    </div>
  );
}

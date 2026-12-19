'use client';

import { useMemo, useState } from 'react';
import { FileUp, Lock } from 'lucide-react';

import { Button } from '@/app/components/ui/Button';
import { getPresetSettingGroups } from '@/app/lib/preset-settings';
import type { MarketplaceItemDetail } from '@/app/lib/marketplace';
import { cn } from '@/app/lib/utils';

import { IssueText, Section } from './Field';
import { PERSONAL_KEYS, splitSettings } from './pack';
import type { Draft } from './types';

type SettingsSectionProps = {
  draft: Draft;
  onChange: (patch: Partial<Draft>) => void;
  /** Reads a dropped or chosen file the same way the page's Open file does. */
  onOpenFile: (file: File) => void;
};

function shortValue(value: unknown) {
  const text = typeof value === 'string' ? value : JSON.stringify(value);
  return text.length > 60 ? `${text.slice(0, 60)}…` : text;
}

export function SettingsSection({ draft, onChange, onOpenFile }: SettingsSectionProps) {
  const [dragging, setDragging] = useState(false);
  const split = useMemo(() => splitSettings(draft.settings), [draft.settings]);
  const groups = useMemo(
    () =>
      getPresetSettingGroups({
        settings: Object.fromEntries(split.kept),
      } as unknown as MarketplaceItemDetail),
    [split.kept],
  );

  const pick = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,application/json';
    input.onchange = () => input.files?.[0] && onOpenFile(input.files[0]);
    input.click();
  };

  const togglePersonal = (key: string) =>
    onChange({
      personalKeys: draft.personalKeys.includes(key)
        ? draft.personalKeys.filter((k) => k !== key)
        : [...draft.personalKeys, key],
    });

  return (
    <Section
      title="Settings"
      aside={
        draft.settings && (
          <Button variant="outline" size="sm" onClick={pick}>
            <FileUp />
            Load another
          </Button>
        )
      }
    >
      <IssueText path="settings" />

      {!draft.settings ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            const file = e.dataTransfer.files[0];
            if (file) onOpenFile(file);
          }}
          className={cn(
            'flex flex-col items-start gap-4 rounded-xl p-6 ring-1 ring-border transition-colors',
            'bg-[repeating-linear-gradient(135deg,transparent_0_10px,color-mix(in_srgb,var(--foreground)_3%,transparent)_10px_11px)]',
            dragging && 'bg-primary/10 ring-2 ring-ring',
          )}
        >
          <div className="flex flex-col gap-1.5">
            <p className="font-medium">Load your settings from Mue</p>
            <p className="max-w-[52ch] text-sm text-muted-foreground">
              In Mue, open Settings, then Advanced, and choose Export. Drop the file here. Your
              notes, name, location and quick links stay out unless you add them below.
            </p>
          </div>
          <Button onClick={pick}>
            <FileUp />
            Choose settings file
          </Button>
        </div>
      ) : (
        <>
          <div className="flex flex-col gap-5">
            <p className="text-sm text-muted-foreground">
              <span className="tabular font-semibold text-foreground">{split.kept.length}</span>{' '}
              settings go in the preset.
            </p>
            <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {groups.map((group) => (
                <div key={group.title} className="flex min-w-0 flex-col gap-2">
                  <h3 className="text-sm font-semibold">{group.title}</h3>
                  <dl className="flex flex-col gap-1 text-[13px]">
                    {group.settings.map((s) => (
                      <div key={s.key} className="flex min-w-0 justify-between gap-3">
                        <dt className="truncate text-muted-foreground" title={s.key}>
                          {s.label}
                        </dt>
                        <dd className="max-w-[45%] shrink-0 truncate font-mono text-[12px]">
                          {shortValue(s.value)}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </div>

          {split.personal.length > 0 && (
            <fieldset className="flex flex-col gap-3 rounded-xl bg-card p-4 ring-1 ring-border">
              <legend className="sr-only">Personal settings</legend>
              <div className="flex items-start gap-2.5">
                <Lock className="mt-0.5 size-4 shrink-0 text-brand-ink" aria-hidden />
                <div className="flex flex-col gap-1">
                  <p className="text-sm font-medium">Left out: these are yours</p>
                  <p className="text-sm text-muted-foreground">
                    Everyone who installs the preset would get them. Tick one only if it’s part of
                    the look.
                  </p>
                </div>
              </div>
              <ul className="flex flex-col gap-1 pl-6.5">
                {split.personal.map(([key, value]) => (
                  <li key={key}>
                    <label className="flex cursor-pointer items-baseline gap-2.5 rounded-md py-1 text-sm">
                      <input
                        type="checkbox"
                        checked={draft.personalKeys.includes(key)}
                        onChange={() => togglePersonal(key)}
                        className="size-4 translate-y-0.5 accent-[var(--brand)]"
                      />
                      <span>{PERSONAL_KEYS[key]}</span>
                      <span className="min-w-0 truncate font-mono text-[12px] text-muted-foreground">
                        {shortValue(value)}
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            </fieldset>
          )}

          {split.dropped.length > 0 && (
            <details className="group text-sm">
              <summary className="cursor-pointer text-muted-foreground hover:text-foreground">
                <span className="tabular">{split.dropped.length}</span> entries of saved state left
                out
              </summary>
              <p className="mt-2 max-w-[60ch] text-muted-foreground">
                Mue keeps these beside your settings: installed packs, caches, stats and what’s on
                screen right now. A preset never includes them.
              </p>
              <p className="mt-2 font-mono text-[12px] leading-relaxed break-words text-muted-foreground">
                {split.dropped.join(', ')}
              </p>
            </details>
          )}
        </>
      )}
    </Section>
  );
}

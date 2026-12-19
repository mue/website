'use client';

import type React from 'react';
import { useState } from 'react';

import { ChevronDown, ChevronUp } from 'lucide-react';

import { Button } from '@/app/components/ui/Button';
import type { PresetSettingGroup } from '@/app/lib/preset-settings';

type PresetSettingsTableProps = {
  groups: PresetSettingGroup[];
};

// whole groups are shown until about this many rows are on the page
const INITIAL_ROW_BUDGET = 30;

const HEX = /^#(?:[0-9a-f]{3}){1,2}$/i;

function parse(value: unknown): unknown {
  if (value === 'true') return true;
  if (value === 'false') return false;
  if (typeof value === 'string' && /^[[{]/.test(value.trim())) {
    try {
      return JSON.parse(value);
    } catch {
      return value;
    }
  }
  return value;
}

function Swatch({ background }: { background: string }) {
  return (
    <span
      aria-hidden
      className="inline-block h-4 w-4 shrink-0 rounded ring-1 ring-border"
      style={{ background }}
    />
  );
}

function Muted({ children }: { children: React.ReactNode }) {
  return <span className="text-muted-foreground">{children}</span>;
}

function widgetName(id: string) {
  return id === 'quicklinks' ? 'Quick links' : id.charAt(0).toUpperCase() + id.slice(1);
}

function SettingValue({ settingKey, value: raw }: { settingKey: string; value: unknown }) {
  const value = parse(raw);

  if (typeof value === 'boolean') {
    return (
      <span className="inline-flex items-center gap-1.5">
        <span
          aria-hidden
          className={`h-1.5 w-1.5 rounded-full ${value ? 'bg-brand' : 'bg-muted-foreground/40'}`}
        />
        <span className={value ? 'text-foreground' : 'text-muted-foreground'}>
          {value ? 'On' : 'Off'}
        </span>
      </span>
    );
  }

  if (value === '' || value === null || value === undefined) return <Muted>Not set</Muted>;

  if (Array.isArray(value)) {
    if (value.length === 0) return <Muted>None</Muted>;
    if (settingKey === 'order') {
      return (
        <ol className="flex flex-wrap gap-1.5">
          {value.map((id, i) => (
            <li
              key={`${id}-${i}`}
              className="inline-flex h-7 items-center gap-1.5 rounded-lg bg-background px-2.5 text-xs"
            >
              <span className="text-muted-foreground tabular">{i + 1}</span>
              {widgetName(String(id))}
            </li>
          ))}
        </ol>
      );
    }
    return (
      <span className="block break-all">
        {value.map((v) => (typeof v === 'string' ? v : JSON.stringify(v))).join(', ')}
      </span>
    );
  }

  if (typeof value === 'object') {
    const entries = Object.keys(value as object);
    if (entries.length === 0) return <Muted>None</Muted>;
    const gradient = (
      value as { gradient?: Array<{ colour: string; stop: number }>; angle?: string }
    ).gradient;
    if (gradient?.length) {
      const angle = (value as { angle?: string }).angle ?? '180';
      const css =
        gradient.length === 1
          ? gradient[0].colour
          : `linear-gradient(${angle}deg, ${gradient.map((g) => `${g.colour} ${g.stop}%`).join(', ')})`;
      return (
        <span className="inline-flex items-center gap-2">
          <Swatch background={css} />
          <span className="font-mono text-xs">{gradient.map((g) => g.colour).join(' → ')}</span>
        </span>
      );
    }
    return (
      <pre className="overflow-hidden text-left font-mono text-xs whitespace-pre-wrap break-words">
        {JSON.stringify(value, null, 2)}
      </pre>
    );
  }

  const text = String(value);
  if (HEX.test(text)) {
    return (
      <span className="inline-flex items-center gap-2">
        <Swatch background={text} />
        <span className="font-mono text-xs">{text}</span>
      </span>
    );
  }
  return <span className="break-words">{text}</span>;
}

/** A preset's settings, grouped like the extension's own settings panel and read as values, not JSON. */
export function PresetSettingsTable({ groups }: PresetSettingsTableProps) {
  const [showAll, setShowAll] = useState(false);

  let rows = 0;
  const initialGroups = groups.filter((group, i) => {
    rows += group.settings.length;
    return i === 0 || rows <= INITIAL_ROW_BUDGET;
  });
  const displayedGroups = showAll ? groups : initialGroups;
  const hiddenCount = groups
    .slice(initialGroups.length)
    .reduce((n, group) => n + group.settings.length, 0);

  return (
    <div className="space-y-6">
      {/* each group is a card; cards flow two-up so short groups don't leave holes */}
      <div className="gap-4 sm:columns-2">
        {displayedGroups.map((group) => (
          <section key={group.title} className="mb-4 break-inside-avoid rounded-2xl bg-muted p-5">
            <div className="mb-3 flex items-baseline justify-between gap-4">
              <h3 className="font-bold text-foreground">{group.title}</h3>
              <span className="plate-caption tabular">{group.settings.length}</span>
            </div>
            <dl className="space-y-1">
              {group.settings.map(({ key, label, value }) =>
                key === 'order' ? (
                  <div key={key} title={key} className="space-y-2 pb-2 text-sm">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="font-medium text-foreground">
                      <SettingValue settingKey={key} value={value} />
                    </dd>
                  </div>
                ) : (
                  <div
                    key={key}
                    title={key}
                    className="flex items-start justify-between gap-4 py-1 text-sm"
                  >
                    <dt className="shrink-0 text-muted-foreground">{label}</dt>
                    <dd className="min-w-0 text-right font-medium text-foreground">
                      <SettingValue settingKey={key} value={value} />
                    </dd>
                  </div>
                ),
              )}
            </dl>
          </section>
        ))}
      </div>

      {hiddenCount > 0 && (
        <div className="flex justify-center">
          <Button
            variant="outline"
            onClick={() => setShowAll(!showAll)}
            className="h-11 rounded-lg px-6"
          >
            {showAll ? (
              <>
                <ChevronUp className="mr-2 h-4 w-4" />
                Show Less
              </>
            ) : (
              <>
                <ChevronDown className="mr-2 h-4 w-4" />
                Show All ({hiddenCount} more)
              </>
            )}
          </Button>
        </div>
      )}
    </div>
  );
}

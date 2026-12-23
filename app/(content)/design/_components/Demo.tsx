'use client';

import { useState, type ReactNode } from 'react';

import { Chip } from '@mue/ui/chip';
import { panelStyles } from '@mue/ui/panel';
import { Segmented, type SegmentedOption } from '@mue/ui/segmented';
import { Moon, Sun } from 'lucide-react';

import { useTheme } from '@/app/components/ThemeProvider';
import { CopyButton } from '@/app/components/ui/CopyButton';
import { cn } from '@/app/lib/utils';

import { themeCss, themeStyle, type TokenTheme } from './tokens';

const themes: SegmentedOption<TokenTheme>[] = [
  { value: 'light', label: 'Light', icon: <Sun /> },
  { value: 'dark', label: 'Dark', icon: <Moon /> },
];

// Menus, dialogs and tooltips are added to the end of the page, outside the demo. The site's own
// ones have a data-slot, so this matches only what a demo opened.
const FLOATING =
  'body > [data-radix-popper-content-wrapper]:not(:has([data-slot])), body > [data-state]:not([data-slot])';

type DemoProps = {
  code: string;
  controls?: ReactNode;
  className?: string;
  children: ReactNode;
};

export function Demo({ code, controls, className, children }: DemoProps) {
  const { resolvedTheme } = useTheme();
  const [chosenTheme, setChosenTheme] = useState<TokenTheme | null>(null);

  return (
    <section aria-label="Live demo" className={cn(panelStyles, 'overflow-hidden')}>
      {chosenTheme && <style>{`${FLOATING}{${themeCss(chosenTheme)}}`}</style>}

      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2.5">
        <h2 className="text-(length:--text-heading) font-semibold">Try it</h2>
        <Segmented
          label="Demo theme"
          value={chosenTheme ?? resolvedTheme}
          options={themes}
          onChange={setChosenTheme}
        />
      </div>

      <div
        style={chosenTheme ? themeStyle(chosenTheme) : undefined}
        className={cn(
          'flex min-h-56 items-center justify-center bg-background p-6 text-foreground transition-colors duration-150',
          className,
        )}
      >
        {children}
      </div>

      {controls && (
        <div className="grid gap-x-6 gap-y-4 border-t border-border p-4">{controls}</div>
      )}

      <div className="relative bg-ink text-[#f5f3f1] dark:border-t dark:border-border dark:bg-black/40">
        <CopyButton
          text={code}
          size="sm"
          showText
          className="absolute top-2.5 right-2.5 bg-ink text-[#f5f3f1]/80 hover:bg-white/15 hover:text-white"
        />
        <pre
          tabIndex={0}
          aria-label="Code for this demo"
          className="overflow-x-auto p-4 pt-12 font-mono text-(length:--text-label) leading-relaxed focus-visible:-outline-offset-2 sm:pt-4 sm:pr-24"
        >
          <code>{code}</code>
        </pre>
      </div>
    </section>
  );
}

type ChoiceProps<T extends string> = {
  label: string;
  value: T;
  options: readonly T[] | SegmentedOption<T>[];
  onChange: (value: T) => void;
};

const sentence = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);

function ControlRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-4">
      <span
        aria-hidden
        className="shrink-0 text-(length:--text-label) font-medium text-muted-foreground sm:w-20"
      >
        {label}
      </span>
      {children}
    </div>
  );
}

/** Picks one value of a prop. */
export function Choice<T extends string>({ label, value, options, onChange }: ChoiceProps<T>) {
  return (
    <ControlRow label={label}>
      <Segmented
        label={label}
        value={value}
        onChange={onChange}
        className="self-start max-sm:[&_label]:px-2"
        options={options.map((option) =>
          typeof option === 'string' ? { value: option, label: sentence(option) } : option,
        )}
      />
    </ControlRow>
  );
}

type OptionsProps = {
  options: Array<{ label: string; on: boolean; onChange: (on: boolean) => void }>;
};

/** Turns props that are either on or off. */
export function Options({ options }: OptionsProps) {
  return (
    <ControlRow label="Options">
      <div role="group" aria-label="Options" className="flex flex-wrap gap-2">
        {options.map(({ label, on, onChange }) => (
          <Chip key={label} selected={on} onClick={() => onChange(!on)}>
            {label}
          </Chip>
        ))}
      </div>
    </ControlRow>
  );
}

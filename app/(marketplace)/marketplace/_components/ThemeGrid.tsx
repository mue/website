'use client';

import { useState, type CSSProperties } from 'react';
import { Segmented } from '@mue/ui/segmented';
import { Check } from 'lucide-react';

import { useEmbed } from '@/app/lib/embed-context';
import type { MarketplaceTheme } from '@/app/lib/marketplace';
import { cn } from '@/app/lib/utils';

import { SearchField } from './SearchField';

const isDark = (hex: string) => {
  const [red, green, blue] = [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));

  return red * 0.299 + green * 0.587 + blue * 0.114 < 140;
};

const idOf = ({
  background,
  accent,
  text,
}: {
  background: string;
  accent: string;
  text?: string;
}) => [background, accent, text ?? ''].join().toLowerCase();

/** A small Mue window in the colours of a theme. */
function ThemePicture({ theme }: { theme: MarketplaceTheme }) {
  const text = theme.text ?? (isDark(theme.background) ? '#ffffff' : '#0a0a0a');
  const line = 'block h-1.5 rounded-full bg-(--text)';

  return (
    <span
      aria-hidden
      style={
        {
          '--page': theme.background,
          '--text': text,
          '--accent-colour': theme.accent,
        } as CSSProperties
      }
      className="flex aspect-[16/10] w-full bg-(--page)"
    >
      <span className="flex w-[34%] flex-col gap-2 border-r border-(--text)/10 bg-(--text)/5 p-3">
        <span className="block h-1.5 w-4/5 rounded-full bg-(--accent-colour)" />
        <span className={cn(line, 'w-3/5 opacity-35')} />
        <span className={cn(line, 'w-3/4 opacity-35')} />
      </span>

      <span className="flex flex-1 flex-col gap-2.5 p-3">
        <span className={cn(line, 'h-2 w-1/2')} />
        <span className={cn(line, 'w-4/5 opacity-45')} />
        <span className={cn(line, 'w-3/5 opacity-45')} />
        <span className="mt-auto block h-4 w-10 self-end rounded-full bg-(--accent-colour)" />
      </span>
    </span>
  );
}

const card =
  'group/theme flex w-full flex-col overflow-hidden rounded-xl bg-card text-left ring-1 ring-border transition-shadow';

function ThemeCard({ theme }: { theme: MarketplaceTheme }) {
  const { isEmbed, isPreview, config, sendMessage } = useEmbed();
  const chosen = Boolean(config.palette) && idOf(config.palette!) === idOf(theme);

  const about = (
    <>
      <ThemePicture theme={theme} />

      <span className="flex items-center gap-2 px-4 py-3">
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[15px] font-semibold text-foreground">
            {theme.name}
          </span>
          {theme.author && (
            <span className="block truncate text-sm text-muted-foreground">by {theme.author}</span>
          )}
        </span>

        {chosen && (
          <Check aria-hidden className="h-4 w-4 shrink-0 text-brand-ink" strokeWidth={2.5} />
        )}
      </span>
    </>
  );

  if (!isEmbed || isPreview) return <div className={card}>{about}</div>;

  return (
    <button
      type="button"
      aria-pressed={chosen}
      onClick={() => sendMessage('marketplace:theme:apply', { theme })}
      className={cn(card, chosen ? 'ring-2 ring-brand' : 'hover:ring-2 hover:ring-foreground/25')}
    >
      {about}
    </button>
  );
}

type Shade = 'all' | 'dark' | 'light';

const SHADES: { value: Shade; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'dark', label: 'Dark' },
  { value: 'light', label: 'Light' },
];

export function ThemeGrid({ themes }: { themes: MarketplaceTheme[] }) {
  const [query, setQuery] = useState('');
  const [shade, setShade] = useState<Shade>('all');
  const wanted = query.trim().toLowerCase();

  const found = themes.filter(({ name, author }) =>
    [name, author ?? ''].some((value) => value.toLowerCase().includes(wanted)),
  );

  const dark = found.filter(({ background }) => isDark(background));
  const light = found.filter(({ background }) => !isDark(background));
  const byShade = { all: [...dark, ...light], dark, light };
  const shown = byShade[shade];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2">
        <Segmented
          label="Show"
          value={shade}
          onChange={(value) => setShade(value as Shade)}
          options={SHADES.map(({ value, label }) => ({
            value,
            label: (
              <>
                {label}
                {byShade[value].length > 0 && (
                  <span className="text-xs text-muted-foreground tabular">
                    {byShade[value].length}
                  </span>
                )}
              </>
            ),
          }))}
        />

        <SearchField
          inline
          value={query}
          onChange={setQuery}
          placeholder="Search themes"
          label="Search themes"
          className="min-w-0 flex-1 basis-60"
        />
      </div>

      <p className="sr-only" aria-live="polite">
        {shown.length} {shown.length === 1 ? 'theme' : 'themes'}
      </p>

      {shown.length > 0 ? (
        <ul role="list" className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4">
          {shown.map((theme) => (
            <li key={theme.name}>
              <ThemeCard theme={theme} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="py-16 text-center text-sm text-muted-foreground">
          {wanted ? `Nothing matches “${query.trim()}”.` : 'Themes couldn’t be loaded.'}
        </p>
      )}
    </div>
  );
}

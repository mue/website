'use client';

import { useWords } from '@/app/lib/words/use-words';
import { useState, type CSSProperties } from 'react';
import { packActionStyles, PackCard, packTitleStyles } from '@mue/ui/pack-card';
import { Segmented } from '@mue/ui/segmented';
import { Check, Bookmark, Plus } from 'lucide-react';

import { Tooltip } from '@/app/components/ui/Tooltip';
import { useEmbed } from '@/app/lib/embed-context';
import { SavedProvider, useSavedContext } from '@/app/lib/saved-context';
import type { MarketplaceTheme } from '@/app/lib/marketplace';
import { cn } from '@/app/lib/utils';

import { SaveButton } from './SaveButton';
import { gridStyles } from './PackGrid';
import { SearchField } from './SearchField';
import { search } from './explorer/search';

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

function ThemePicture({ theme }: { theme: MarketplaceTheme }) {
  const text = theme.text ?? (isDark(theme.background) ? '#ffffff' : '#0a0a0a');
  const line = 'block h-1 rounded-full bg-(--text)';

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
      className="grid place-items-center place-self-stretch bg-(--page)"
    >
      <span className="flex aspect-[16/10] w-3/5 overflow-hidden rounded-[10px] shadow-[0_10px_28px_-10px_rgb(0_0_0/50%)] ring-1 ring-(--text)/15 transition-transform duration-500 ease-out-expo group-hover/card:scale-105 motion-reduce:transition-none">
        <span className="flex w-[34%] flex-col gap-1.5 bg-(--text)/8 p-2">
          <span className="block h-1 w-4/5 rounded-full bg-(--accent-colour)" />
          <span className={cn(line, 'w-3/5 opacity-35')} />
          <span className={cn(line, 'w-3/4 opacity-35')} />
        </span>

        <span className="flex flex-1 flex-col gap-1.5 p-2">
          <span className={cn(line, 'h-1.5 w-1/2')} />
          <span className={cn(line, 'w-4/5 opacity-45')} />
          <span className={cn(line, 'w-3/5 opacity-45')} />
          <span className="mt-auto block h-2.5 w-7 self-end rounded-full bg-(--accent-colour)" />
        </span>
      </span>
    </span>
  );
}

function ThemeCard({ theme }: { theme: MarketplaceTheme }) {
  const { isEmbed, isPreview, config, sendMessage } = useEmbed();

  const chosen = Boolean(config.palette) && idOf(config.palette!) === idOf(theme);
  const { say } = useWords();
  const usable = isEmbed && !isPreview;

  const use = () => sendMessage('marketplace:theme:apply', { theme });

  return (
    <PackCard
      name={theme.name}
      picture={<ThemePicture theme={theme} />}
      title={
        <h3 className="m-0 font-[inherit]">
          {usable ? (
            <button type="button" onClick={use} className={packTitleStyles}>
              {theme.name}
            </button>
          ) : (
            <span className="line-clamp-2 text-[15px] leading-snug font-semibold">
              {theme.name}
            </span>
          )}
        </h3>
      }
      byline={theme.author && say('by', { author: theme.author })}
      caption={say('discover.themes.type')}
      mark={<SaveButton type="themes" name={theme.name} label={theme.name} />}
      action={
        usable &&
        (chosen ? (
          <Tooltip content={say('discover.themes.in_use')}>
            <span
              role="img"
              aria-label={say('discover.themes.in_use')}
              className={cn(packActionStyles, 'cursor-default text-brand-ink')}
            >
              <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
            </span>
          </Tooltip>
        ) : (
          <Tooltip content={say('discover.themes.use')}>
            <button
              type="button"
              aria-label={say('discover.themes.use_named', { name: theme.name })}
              onClick={use}
              className={packActionStyles}
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </Tooltip>
        ))
      }
    />
  );
}

type Show = 'all' | 'dark' | 'light' | 'saved';

export function ThemeGrid({ themes }: { themes: MarketplaceTheme[] }) {
  return (
    <SavedProvider>
      <Themes themes={themes} />
    </SavedProvider>
  );
}

function Themes({ themes }: { themes: MarketplaceTheme[] }) {
  const { isEmbed } = useEmbed();
  const { isSaved } = useSavedContext();
  const { say } = useWords();

  const [query, setQuery] = useState('');
  const [show, setShow] = useState<Show>('all');
  const wanted = query.trim();

  const matched = search(
    themes.map((theme) => ({
      theme,
      type: 'themes',
      name: theme.name,
      display_name: theme.name,
      author: theme.author,
      in_collections: [],
    })),
    query,
  );
  const found = matched ? matched.items.map(({ theme }) => theme) : themes;

  const dark = found.filter(({ background }) => isDark(background));
  const light = found.filter(({ background }) => !isDark(background));
  const all = [...dark, ...light];
  const saved = all.filter(({ name }) => isSaved('themes', name));
  const shown = { all, dark, light, saved }[show];

  const options = [
    { value: 'all', label: say('discover.show.options.all'), count: all.length },
    { value: 'dark', label: say('discover.themes.dark'), count: dark.length },
    { value: 'light', label: say('discover.themes.light'), count: light.length },
    {
      value: 'saved',
      label: say('discover.show.options.saved'),
      count: saved.length,
      icon: (
        <Bookmark className={cn('max-sm:hidden', show === 'saved' && 'fill-current text-brand')} />
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2">
        <SearchField
          inline
          value={query}
          onChange={setQuery}
          placeholder={say('discover.themes.search')}
          label={say('discover.themes.search')}
          className="min-w-0 flex-1 basis-60"
        />

        <Segmented
          label={say('discover.show.title')}
          value={show}
          onChange={(value) => setShow(value as Show)}
          options={options.map(({ label, count, ...option }) => ({
            ...option,
            label: (
              <>
                {label}
                {count > 0 && (
                  <span className="text-xs text-muted-foreground tabular">{count}</span>
                )}
              </>
            ),
          }))}
        />
      </div>

      <p className="sr-only" aria-live="polite">
        {say('discover.counts.themes', { count: shown.length })}
      </p>

      {shown.length > 0 ? (
        <ul role="list" className={gridStyles(isEmbed)}>
          {shown.map((theme) => (
            <li key={theme.name}>
              <ThemeCard theme={theme} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="py-16 text-center text-sm text-muted-foreground">
          {themes.length === 0
            ? say('discover.themes.failed')
            : show === 'saved' && !wanted
              ? say('discover.themes.nothing_saved')
              : say('discover.themes.no_matches', { query: query.trim() })}
        </p>
      )}
    </div>
  );
}

'use client';

import { useWords } from '@/app/lib/words/use-words';
import { packActionStyles } from '@mue/ui/pack-card';
import { Bookmark } from 'lucide-react';

import { Tooltip } from '@/app/components/ui/Tooltip';
import { useEmbed } from '@/app/lib/embed-context';
import { useSavedContext } from '@/app/lib/saved-context';
import { cn } from '@/app/lib/utils';

type SaveButtonProps = { type: string; name: string; label: string };

export function SaveButton({ type, name, label }: SaveButtonProps) {
  const { library } = useEmbed();
  const { toggleSaved, isSaved } = useSavedContext();
  const { say } = useWords();
  const saved = isSaved(type, name);

  return (
    <Tooltip content={say(saved ? 'discover.card.unsave' : 'discover.card.save')}>
      <button
        type="button"
        onClick={() => toggleSaved(type, name)}
        aria-pressed={saved}
        aria-label={say('discover.card.save_named', { name: label })}
        className={cn(
          packActionStyles,
          saved && 'text-brand',
          !library &&
            !saved &&
            'focus-visible:opacity-100 md:opacity-0 md:group-focus-within/card:opacity-100 md:group-hover/card:opacity-100',
        )}
      >
        <Bookmark className={cn('h-3.5 w-3.5', saved && 'fill-current')} />
      </button>
    </Tooltip>
  );
}

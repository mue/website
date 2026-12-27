'use client';

import { useWords } from '@/app/lib/words/use-words';
import { useState } from 'react';

import { X } from 'lucide-react';

import Logo from '@/app/components/Logo';
import { Button } from '@/app/components/ui/Button';
import { cn } from '@/app/lib/utils';

type AddButtonProps = {
  added: boolean;
  onAdd: () => void;
  onRemove: () => void;
  className?: string;
};

const face =
  'col-start-1 row-start-1 flex items-center justify-center gap-2 transition-[opacity,translate] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none';

export function AddButton({ added, onAdd, onRemove, className }: AddButtonProps) {
  const [touched, setTouched] = useState(false);
  const [fresh, setFresh] = useState(false);
  const { say } = useWords();
  const still = !touched && 'transition-none';

  const press = () => {
    setTouched(true);
    setFresh(!added);

    if (added) onRemove();
    else onAdd();
  };

  return (
    <Button
      size="lg"
      variant={added ? 'outline' : 'default'}
      onClick={press}
      onPointerEnter={() => setTouched(true)}
      onPointerLeave={() => setFresh(false)}
      onBlur={() => setFresh(false)}
      aria-label={say(added ? 'discover.item.remove_named' : 'discover.item.add')}
      className={cn(
        'group/add grid min-w-36 overflow-hidden transition-[background-color,color,box-shadow,scale] duration-300 active:scale-[0.97] motion-reduce:transition-none',
        still,
        className,
      )}
    >
      <span className={cn(face, still, added && '-translate-y-full opacity-0')}>
        <Logo
          width={20}
          height={20}
          aria-hidden
          className="rounded-full ring-2 ring-white/90 transition-[scale] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/add:scale-115 motion-reduce:transition-none"
        />
        {say('discover.item.add')}
      </span>

      <span
        className={cn(
          face,
          still,
          !added && 'translate-y-full opacity-0',
          added &&
            !fresh &&
            'group-hover/add:-translate-y-full group-hover/add:opacity-0 group-focus-visible/add:-translate-y-full group-focus-visible/add:opacity-0 pointer-coarse:-translate-y-full pointer-coarse:opacity-0',
        )}
      >
        <svg viewBox="0 0 16 16" fill="none" aria-hidden className="size-4 text-brand-ink">
          <path
            d="M3 8.5 6.5 12 13 4.5"
            pathLength={1}
            stroke="currentColor"
            strokeWidth={2.25}
            strokeLinecap="round"
            strokeLinejoin="round"
            className={cn(
              'transition-[stroke-dashoffset] delay-150 duration-300 ease-out [stroke-dasharray:1] motion-reduce:transition-none',
              still,
              added ? '[stroke-dashoffset:0]' : '[stroke-dashoffset:1]',
            )}
          />
        </svg>
        {say('discover.item.added')}
      </span>

      <span
        className={cn(
          face,
          still,
          'translate-y-full opacity-0',
          added &&
            !fresh &&
            'group-hover/add:translate-y-0 group-hover/add:opacity-100 group-focus-visible/add:translate-y-0 group-focus-visible/add:opacity-100 pointer-coarse:translate-y-0 pointer-coarse:opacity-100',
        )}
      >
        <X className="size-4" />
        {say('discover.item.remove')}
      </span>
    </Button>
  );
}

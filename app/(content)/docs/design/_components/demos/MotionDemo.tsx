'use client';

import { useState } from 'react';

import { Button } from '@mue/ui/button';
import {
  glideStyles,
  nudgeStyles,
  popStyles,
  Trail,
  useCarryingGlide,
  useGlide,
} from '@mue/ui/motion';
import { ArrowRight, Check, Copy, Image, Palette, Settings } from 'lucide-react';

import { cn } from '@/app/lib/utils';

import { Demo, Options } from '../Demo';

const pages = [
  { name: 'Background', icon: Image },
  { name: 'Appearance', icon: Palette },
  { name: 'General', icon: Settings },
];

const example = `import { glideStyles, Trail, useCarryingGlide } from '@mue/ui/motion';

const glide = useCarryingGlide({ item: 'button', icon: 'var(--brand-ink)' });

<nav className="relative isolate">
  <Trail item="button" />

  {pages.map(({ name, icon: Icon }) => (
    <button key={name} className="relative" onClick={() => open(name)}>
      {name === page && (
        <span ref={glide} data-glide className={cn(glideStyles, 'inset-0 -z-1 bg-secondary')} />
      )}
      <Icon />
      {name}
    </button>
  ))}
</nav>`;

export function MotionDemo() {
  const carrying = useCarryingGlide({ item: 'button', icon: 'var(--brand-ink)' });
  const plain = useGlide();

  const [page, setPage] = useState('Background');
  const [carry, setCarry] = useState(true);
  const [copied, setCopied] = useState(false);

  const copy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <Demo
      className="flex-wrap gap-10"
      code={example}
      controls={
        <Options
          options={[{ label: 'Change colour under the mark', on: carry, onChange: setCarry }]}
        />
      }
    >
      <nav aria-label="Example pages" className="relative isolate flex w-48 flex-col">
        <Trail item="button" className="bg-secondary/60" />

        {pages.map(({ name, icon: Icon }) => {
          const chosen = name === page;

          return (
            <button
              key={name}
              type="button"
              aria-current={chosen ? 'page' : undefined}
              onClick={() => setPage(name)}
              className={cn(
                'relative flex h-9 cursor-pointer items-center gap-3 rounded-[8px] px-2.5 text-(length:--text-body) font-medium transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring',
                chosen ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {chosen && (
                <span
                  ref={carry ? carrying : plain}
                  aria-hidden
                  data-glide
                  className={cn(
                    glideStyles,
                    'inset-0 -z-1 rounded-[8px] bg-[color-mix(in_oklab,var(--secondary),var(--foreground)_8%)] duration-450',
                  )}
                />
              )}
              <Icon className={cn('size-4', chosen && 'text-brand-ink')} />
              {name}
            </button>
          );
        })}
      </nav>

      <div className="flex flex-col items-start gap-3">
        <Button onClick={copy}>
          {copied ? <Check className={popStyles} /> : <Copy />}
          {copied ? 'Copied' : 'Copy'}
        </Button>

        <Button variant="primary">
          Point at me
          <ArrowRight className={nudgeStyles.forward} />
        </Button>
      </div>
    </Demo>
  );
}

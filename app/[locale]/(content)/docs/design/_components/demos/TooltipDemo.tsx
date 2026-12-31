'use client';

import { useState } from 'react';

import { IconButton } from '@mue/ui/button';
import { Input } from '@mue/ui/input';
import { Tooltip, TooltipProvider } from '@mue/ui/tooltip';
import { HeartIcon } from 'lucide-react';

import { element, snippet } from '../code';
import { Choice, Demo } from '../Demo';

const sides = ['top', 'right', 'bottom', 'left'] as const;

export function TooltipDemo() {
  const [side, setSide] = useState<(typeof sides)[number]>('bottom');
  const [label, setLabel] = useState('Add to favourites');

  const quoted = label.replaceAll('"', '&quot;');

  return (
    <Demo
      code={snippet(
        [
          `import { IconButton } from '@mue/ui/button';`,
          `import { Tooltip } from '@mue/ui/tooltip';`,
          `import { HeartIcon } from 'lucide-react';`,
        ],
        element(
          'Tooltip',
          { label: quoted, side: side === 'bottom' ? undefined : side },
          element('IconButton', { label: quoted }, '<HeartIcon />'),
        ),
      )}
      controls={
        <>
          <Choice label="Side" value={side} options={sides} onChange={setSide} />
          <label className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-4">
            <span className="shrink-0 text-(length:--text-label) font-medium text-muted-foreground sm:w-20">
              Label
            </span>
            <Input
              value={label}
              onChange={(event) => setLabel(event.target.value)}
              className="max-w-64"
            />
          </label>
        </>
      }
    >
      <TooltipProvider delayDuration={300}>
        <Tooltip label={label} side={side}>
          <IconButton label={label}>
            <HeartIcon />
          </IconButton>
        </Tooltip>
      </TooltipProvider>
    </Demo>
  );
}

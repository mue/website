'use client';

import { useState } from 'react';

import { Button } from '@mue/ui/button';
import { PlayIcon } from 'lucide-react';

import { cn } from '@/app/lib/utils';

const still = 'motion-reduce:transition-none';

const samples = [
  {
    name: '150ms',
    use: 'Colour and focus',
    render: (on: boolean) => (
      <div
        className={cn(
          'h-(--size-control) w-28 rounded-(--radius-control) ring-1 ring-border transition-colors duration-150',
          still,
          on ? 'bg-foreground' : 'bg-secondary',
        )}
      />
    ),
  },
  {
    name: '200ms',
    use: 'Menus and dialogs appearing',
    render: (on: boolean) => (
      <div
        className={cn(
          'grid h-20 w-28 content-start gap-2 rounded-(--radius-panel) bg-popover p-3 shadow-(--shadow-menu) ring-1 ring-border transition-[opacity,scale] duration-200 ease-out',
          still,
          on ? 'opacity-100' : 'scale-95 opacity-0',
        )}
      >
        <span className="h-2 w-16 rounded-full bg-secondary" />
        <span className="h-2 w-12 rounded-full bg-secondary" />
      </div>
    ),
  },
  {
    name: '300ms ease-out-expo',
    use: 'Something that moves',
    render: (on: boolean) => (
      <div className="w-36 border-b border-border">
        <div
          className={cn(
            'h-0.5 w-18 rounded-full bg-brand transition-transform duration-300 ease-out-expo',
            still,
            on && 'translate-x-full',
          )}
        />
      </div>
    ),
  },
];

export function MotionSpecimen() {
  const [on, setOn] = useState(true);

  return (
    <section
      aria-label="Motion samples"
      className="overflow-hidden rounded-xl bg-card ring-1 ring-border"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-2.5">
        <h2 className="text-(length:--text-heading) font-semibold">See it move</h2>
        <Button onClick={() => setOn(!on)}>
          <PlayIcon />
          Play
        </Button>
      </div>

      <ul className="grid divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {samples.map(({ name, use, render }) => (
          <li key={name} className="flex flex-col">
            <div aria-hidden className="grid h-36 place-items-center">
              {render(on)}
            </div>
            <div className="px-4 pb-4">
              <p className="text-(length:--text-body) font-medium">{name}</p>
              <p className="text-(length:--text-label) text-muted-foreground">{use}</p>
            </div>
          </li>
        ))}
      </ul>

      <p className="hidden border-t border-border px-4 py-3 text-(length:--text-label) text-muted-foreground motion-reduce:block">
        Your system asks for less motion, so these change straight away.
      </p>
    </section>
  );
}

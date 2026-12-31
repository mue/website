'use client';

import { useState } from 'react';

import Image from 'next/image';

import { Button } from '@mue/ui/button';
import { Skeleton } from '@mue/ui/skeleton';

import { element, snippet } from '../code';
import { Choice, Demo } from '../Demo';

const shapes = {
  text: 'h-4 w-48',
  button: 'h-(--size-control) w-28 rounded-(--radius-control)',
  photo: 'h-32 w-56 rounded-(--radius-panel)',
};

const states = ['loading', 'loaded'] as const;

export function SkeletonDemo() {
  const [shape, setShape] = useState<keyof typeof shapes>('photo');
  const [state, setState] = useState<(typeof states)[number]>('loading');

  const loading = state === 'loading';

  return (
    <Demo
      code={snippet(
        `import { Skeleton } from '@mue/ui/skeleton';`,
        element('Skeleton', { className: shapes[shape] }),
      )}
      controls={
        <>
          <Choice
            label="Shape"
            value={shape}
            options={['text', 'button', 'photo']}
            onChange={setShape}
          />
          <Choice label="State" value={state} options={states} onChange={setState} />
        </>
      }
    >
      <div aria-busy={loading} className="flex h-32 items-center justify-center">
        {loading && <Skeleton className={shapes[shape]} />}
        {!loading && shape === 'text' && (
          <p className="w-48 text-(length:--text-body) leading-4">Photo by David Ralph</p>
        )}
        {!loading && shape === 'button' && <Button className="w-28">Add pack</Button>}
        {!loading && shape === 'photo' && (
          <Image
            src="/muetab_screenshot_2.webp"
            alt="A Mue new tab page"
            width={224}
            height={128}
            className="h-32 w-56 rounded-(--radius-panel) object-cover"
          />
        )}
      </div>
    </Demo>
  );
}

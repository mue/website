'use client';

import { useState } from 'react';

import { Panel, PanelRows } from '@mue/ui/panel';

import { element, snippet } from '../code';
import { Choice, Demo } from '../Demo';

const kinds = [
  { value: 'Panel', label: 'Panel' },
  { value: 'PanelRows', label: 'PanelRows' },
] as const;

const rows = ['Clock', 'Greeting', 'Quote', 'Weather'];

export function PanelDemo() {
  const [kind, setKind] = useState<(typeof kinds)[number]['value']>('PanelRows');
  const [count, setCount] = useState<'2' | '3' | '4'>('3');

  const shown = rows.slice(0, Number(count));
  const text = 'Your settings stay on this device.';

  return (
    <Demo
      code={snippet(
        `import { ${kind} } from '@mue/ui/panel';`,
        kind === 'Panel'
          ? element(kind, {}, text)
          : element(
              kind,
              {},
              shown.map((row) => element('div', {}, row)),
            ),
      )}
      controls={
        <>
          <Choice label="Element" value={kind} options={[...kinds]} onChange={setKind} />
          {kind === 'PanelRows' && (
            <Choice label="Rows" value={count} options={['2', '3', '4']} onChange={setCount} />
          )}
        </>
      }
    >
      {kind === 'Panel' ? (
        <Panel className="w-full max-w-80">{text}</Panel>
      ) : (
        <PanelRows className="w-full max-w-80">
          {shown.map((row) => (
            <div key={row}>{row}</div>
          ))}
        </PanelRows>
      )}
    </Demo>
  );
}

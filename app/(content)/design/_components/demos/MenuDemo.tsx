'use client';

import { useState } from 'react';

import { IconButton } from '@mue/ui/button';
import { Menu } from '@mue/ui/menu';
import { CopyIcon, EllipsisIcon, PencilIcon, Trash2Icon } from 'lucide-react';

import { code, element, snippet } from '../code';
import { Choice, Demo, Options } from '../Demo';

const aligns = ['start', 'center', 'end'] as const;

const actions = [
  { label: 'Edit', handler: 'edit', Icon: PencilIcon, icon: 'PencilIcon' },
  { label: 'Duplicate', handler: 'duplicate', Icon: CopyIcon, icon: 'CopyIcon' },
  { label: 'Remove', handler: 'remove', Icon: Trash2Icon, icon: 'Trash2Icon', destructive: true },
];

export function MenuDemo() {
  const [align, setAlign] = useState<(typeof aligns)[number]>('end');
  const [icons, setIcons] = useState(true);
  const [disabled, setDisabled] = useState(false);
  const [chosen, setChosen] = useState('');

  const isDisabled = (label: string) => disabled && label === 'Duplicate';

  const items = actions.map(({ label, handler, icon, destructive }) =>
    [
      `  { label: '${label}', onSelect: ${handler}`,
      icons && `icon: <${icon} />`,
      destructive && 'destructive: true',
      isDisabled(label) && 'disabled: true',
    ]
      .filter(Boolean)
      .join(', '),
  );

  const imported = ['EllipsisIcon', ...(icons ? actions.map(({ icon }) => icon) : [])].sort();

  return (
    <Demo
      className="flex-col gap-4"
      code={snippet(
        [
          `import { IconButton } from '@mue/ui/button';`,
          `import { Menu } from '@mue/ui/menu';`,
          `import { ${imported.join(', ')} } from 'lucide-react';`,
        ],
        element('Menu', {
          align: align === 'end' ? undefined : align,
          trigger: code(`\n  ${element('IconButton', { label: 'More' }, '<EllipsisIcon />')}\n`),
          items: code(['[', ...items.map((item) => `${item} },`), ']'].join('\n')),
        }),
      )}
      controls={
        <>
          <Choice label="Align" value={align} options={aligns} onChange={setAlign} />
          <Options
            options={[
              { label: 'Icons', on: icons, onChange: setIcons },
              { label: 'One item disabled', on: disabled, onChange: setDisabled },
            ]}
          />
        </>
      }
    >
      <Menu
        align={align}
        trigger={
          <IconButton label="More">
            <EllipsisIcon />
          </IconButton>
        }
        items={actions.map(({ label, Icon, destructive }) => ({
          label,
          destructive,
          disabled: isDisabled(label),
          icon: icons ? <Icon /> : undefined,
          onSelect: () => setChosen(label),
        }))}
      />
      <p aria-live="polite" className="text-(length:--text-label) text-muted-foreground">
        {chosen ? `You chose ${chosen}.` : 'Open the menu and choose something.'}
      </p>
    </Demo>
  );
}

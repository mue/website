'use client';

import { useState } from 'react';

import { IconButton } from '@mue/ui/button';
import { Menu, type MenuItem } from '@mue/ui/menu';
import { CopyIcon, EllipsisIcon, ExternalLinkIcon, PencilIcon, Trash2Icon } from 'lucide-react';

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
  const [link, setLink] = useState(true);
  const [separator, setSeparator] = useState(true);
  const [chosen, setChosen] = useState('');

  const isDisabled = (label: string) => disabled && label === 'Duplicate';

  const actionLines = actions.map(({ label, handler, icon, destructive }) =>
    [
      `  { label: '${label}', onSelect: ${handler}`,
      icons && `icon: <${icon} />`,
      destructive && 'destructive: true',
      isDisabled(label) && 'disabled: true',
    ]
      .filter(Boolean)
      .join(', '),
  );

  const linkLine = `  { label: 'View listing', href: '/marketplace', target: '_blank'${
    icons ? ', icon: <ExternalLinkIcon />' : ''
  }`;
  const lines = [
    ...actionLines.slice(0, -1).map((line) => `${line} },`),
    ...(link ? [`${linkLine} },`] : []),
    ...(separator ? [`  'separator',`] : []),
    `${actionLines.at(-1)} },`,
  ];

  const imported = [
    'EllipsisIcon',
    ...(icons ? actions.map(({ icon }) => icon) : []),
    ...(icons && link ? ['ExternalLinkIcon'] : []),
  ].sort();

  const buttons: MenuItem[] = actions.map(({ label, Icon, destructive }) => ({
    label,
    destructive,
    disabled: isDisabled(label),
    icon: icons ? <Icon /> : undefined,
    onSelect: () => setChosen(label),
  }));
  const items: MenuItem[] = [
    ...buttons.slice(0, -1),
    ...(link
      ? [
          {
            label: 'View listing',
            href: '/marketplace',
            target: '_blank',
            icon: icons ? <ExternalLinkIcon /> : undefined,
          },
        ]
      : []),
    ...(separator ? (['separator'] as const) : []),
    ...buttons.slice(-1),
  ];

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
          items: code(['[', ...lines, ']'].join('\n')),
        }),
      )}
      controls={
        <>
          <Choice label="Align" value={align} options={aligns} onChange={setAlign} />
          <Options
            options={[
              { label: 'Icons', on: icons, onChange: setIcons },
              { label: 'Link', on: link, onChange: setLink },
              { label: 'Separator', on: separator, onChange: setSeparator },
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
        items={items}
      />
      <p aria-live="polite" className="text-(length:--text-label) text-muted-foreground">
        {chosen ? `You chose ${chosen}.` : 'Open the menu and choose something.'}
      </p>
    </Demo>
  );
}

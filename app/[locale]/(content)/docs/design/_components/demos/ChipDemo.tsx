'use client';

import { useState } from 'react';

import Link from 'next/link';

import { Chip, chipStyles } from '@mue/ui/chip';
import { MountainIcon, StoreIcon } from 'lucide-react';

import { code, element, snippet } from '../code';
import { Demo, Options } from '../Demo';

export function ChipDemo() {
  const [selected, setSelected] = useState(true);
  const [icon, setIcon] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [link, setLink] = useState(false);

  const label = link ? 'Marketplace' : 'Mountains';
  const Icon = link ? StoreIcon : MountainIcon;
  const iconName = link ? 'StoreIcon' : 'MountainIcon';
  const children = [icon ? `<${iconName} />` : '', label];

  const source = link
    ? element(
        'a',
        { href: '/marketplace', className: code(`chipStyles(${selected || ''})`) },
        children,
      )
    : element(
        'Chip',
        {
          selected: code('selected'),
          onClick: code('() => setSelected(!selected)'),
          disabled,
        },
        children,
      );

  return (
    <Demo
      code={snippet(
        [
          `import { ${link ? 'chipStyles' : 'Chip'} } from '@mue/ui/chip';`,
          icon && `import { ${iconName} } from 'lucide-react';`,
        ].filter((line) => line !== false),
        !link && `const [selected, setSelected] = useState(${selected});`,
        source,
      )}
      controls={
        <Options
          options={[
            { label: 'Selected', on: selected, onChange: setSelected },
            { label: 'Icon', on: icon, onChange: setIcon },
            { label: 'Link', on: link, onChange: setLink },
            ...(link ? [] : [{ label: 'Disabled', on: disabled, onChange: setDisabled }]),
          ]}
        />
      }
    >
      {link ? (
        <Link href="/marketplace" className={chipStyles(selected)}>
          {icon && <Icon />}
          {label}
        </Link>
      ) : (
        <Chip selected={selected} onClick={() => setSelected(!selected)} disabled={disabled}>
          {icon && <Icon />}
          {label}
        </Chip>
      )}
    </Demo>
  );
}

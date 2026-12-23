'use client';

import { useState } from 'react';

import { Chip } from '@mue/ui/chip';
import { MountainIcon } from 'lucide-react';

import { code, element, snippet } from '../code';
import { Demo, Options } from '../Demo';

export function ChipDemo() {
  const [selected, setSelected] = useState(true);
  const [icon, setIcon] = useState(false);
  const [disabled, setDisabled] = useState(false);

  return (
    <Demo
      code={snippet(
        [
          `import { Chip } from '@mue/ui/chip';`,
          icon ? `import { MountainIcon } from 'lucide-react';` : '',
        ],
        `const [selected, setSelected] = useState(${selected});`,
        element(
          'Chip',
          {
            selected: code('selected'),
            onClick: code('() => setSelected(!selected)'),
            disabled,
          },
          [icon ? '<MountainIcon />' : '', 'Mountains'],
        ),
      )}
      controls={
        <Options
          options={[
            { label: 'Selected', on: selected, onChange: setSelected },
            { label: 'Icon', on: icon, onChange: setIcon },
            { label: 'Disabled', on: disabled, onChange: setDisabled },
          ]}
        />
      }
    >
      <Chip selected={selected} onClick={() => setSelected(!selected)} disabled={disabled}>
        {icon && <MountainIcon />}
        Mountains
      </Chip>
    </Demo>
  );
}

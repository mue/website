'use client';

import { useState } from 'react';

import { Button } from '@mue/ui/button';
import { Dialog } from '@mue/ui/dialog';

import { code, element, snippet } from '../code';
import { Choice, Demo, Options } from '../Demo';

const examples = {
  destructive: {
    title: 'Reset Mue?',
    description: 'This deletes all your settings.',
    action: 'Reset',
  },
  primary: {
    title: 'Add this pack?',
    description: 'Its photos join the ones you already have.',
    action: 'Add pack',
  },
};

export function DialogDemo() {
  const [open, setOpen] = useState(false);
  const [variant, setVariant] = useState<keyof typeof examples>('destructive');
  const [description, setDescription] = useState(true);
  const [footer, setFooter] = useState(true);

  const example = examples[variant];
  const close = () => setOpen(false);

  const buttons = [
    '<>',
    `  ${element('Button', { onClick: code('close') }, 'Cancel')}`,
    `  ${element('Button', { variant, onClick: code('confirm') }, example.action)}`,
    '</>',
  ].join('\n');

  return (
    <Demo
      code={snippet(
        [
          footer ? `import { Button } from '@mue/ui/button';` : '',
          `import { Dialog } from '@mue/ui/dialog';`,
        ],
        element('Dialog', {
          open: code('open'),
          onClose: code('close'),
          title: example.title,
          description: description ? example.description : undefined,
          closeLabel: 'Close',
          footer: footer ? code(`\n${buttons.replace(/^/gm, '  ')}\n`) : undefined,
        }),
      )}
      controls={
        <>
          <Choice
            label="Action"
            value={variant}
            options={['destructive', 'primary']}
            onChange={setVariant}
          />
          <Options
            options={[
              { label: 'Description', on: description, onChange: setDescription },
              { label: 'Buttons', on: footer, onChange: setFooter },
            ]}
          />
        </>
      }
    >
      <Button onClick={() => setOpen(true)}>Open the dialog</Button>

      <Dialog
        open={open}
        onClose={close}
        title={example.title}
        description={description ? example.description : undefined}
        closeLabel="Close"
        footer={
          footer && (
            <>
              <Button onClick={close}>Cancel</Button>
              <Button variant={variant} onClick={close}>
                {example.action}
              </Button>
            </>
          )
        }
      />
    </Demo>
  );
}

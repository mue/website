'use client';

import { useState } from 'react';

import { Input, Textarea } from '@mue/ui/input';

import { code, element, snippet } from '../code';
import { Choice, Demo, Options } from '../Demo';

const kinds = [
  { value: 'Input', label: 'Input' },
  { value: 'Textarea', label: 'Textarea' },
] as const;

const types = ['search', 'url', 'email', 'number'] as const;

const examples = {
  search: { label: 'Search packs', placeholder: 'Mountains' },
  url: { label: 'Website address', placeholder: 'https://muetab.com' },
  email: { label: 'Email address', placeholder: 'you@example.com' },
  number: { label: 'Photos to keep', placeholder: '20' },
};

export function InputDemo() {
  const [kind, setKind] = useState<(typeof kinds)[number]['value']>('Input');
  const [type, setType] = useState<(typeof types)[number]>('search');
  const [invalid, setInvalid] = useState(false);
  const [disabled, setDisabled] = useState(false);

  const { label, placeholder } = examples[type];
  const state = { 'aria-invalid': invalid || undefined, disabled };

  return (
    <Demo
      code={snippet(
        `import { ${kind} } from '@mue/ui/input';`,
        element(
          kind,
          kind === 'Input'
            ? { 'aria-label': label, type, placeholder, ...state }
            : { 'aria-label': 'Message', rows: code('4'), ...state },
        ),
      )}
      controls={
        <>
          <Choice label="Element" value={kind} options={[...kinds]} onChange={setKind} />
          {kind === 'Input' && (
            <Choice
              label="Type"
              value={type}
              onChange={setType}
              options={types.map((value) => ({
                value,
                label: value === 'url' ? 'URL' : value[0].toUpperCase() + value.slice(1),
              }))}
            />
          )}
          <Options
            options={[
              { label: 'Invalid', on: invalid, onChange: setInvalid },
              { label: 'Disabled', on: disabled, onChange: setDisabled },
            ]}
          />
        </>
      }
    >
      <div className="w-full max-w-80">
        {kind === 'Input' ? (
          <Input key={type} aria-label={label} type={type} placeholder={placeholder} {...state} />
        ) : (
          <Textarea aria-label="Message" rows={4} {...state} />
        )}
      </div>
    </Demo>
  );
}

'use client';

import { useState } from 'react';

import { Field } from '@mue/ui/field';
import { Input, Textarea } from '@mue/ui/input';
import { Select } from '@mue/ui/select';

import { code, element, snippet } from '../code';
import { Choice, Demo } from '../Demo';

const messages = ['none', 'hint', 'error'] as const;
const controls = ['input', 'textarea', 'select'] as const;

const examples = {
  input: {
    label: 'Website address',
    hint: 'Opens when you click the quick link.',
    error: 'Enter a full address, such as https://muetab.com',
    source: ['Input', element('Input', { type: 'url' })],
  },
  textarea: {
    label: 'Message',
    hint: 'Shown under the clock.',
    error: 'Write a message, or turn the widget off.',
    source: ['Textarea', element('Textarea', { rows: code('3') })],
  },
  select: {
    label: 'Refresh every',
    hint: 'A new photo loads each time.',
    error: 'Choose how often the photo changes.',
    source: [
      'Select',
      element('Select', {
        value: code('interval'),
        onChange: code('setInterval'),
        options: code('intervals'),
      }),
    ],
  },
};

const intervals = [
  { value: 'tab', label: 'New tab' },
  { value: 'hour', label: 'Hour' },
  { value: 'day', label: 'Day' },
];

export function FieldDemo() {
  const [control, setControl] = useState<(typeof controls)[number]>('input');
  const [message, setMessage] = useState<(typeof messages)[number]>('hint');
  const [interval, setInterval] = useState('tab');

  const { label, hint, error, source } = examples[control];
  const text = {
    hint: message === 'hint' ? hint : undefined,
    error: message === 'error' ? error : undefined,
  };

  const [name, markup] = source;

  return (
    <Demo
      code={snippet(
        [
          `import { Field } from '@mue/ui/field';`,
          `import { ${name} } from '@mue/ui/${control === 'select' ? 'select' : 'input'}';`,
        ],
        element('Field', { label, ...text }, markup),
      )}
      controls={
        <>
          <Choice label="Control" value={control} options={controls} onChange={setControl} />
          <Choice label="Message" value={message} options={messages} onChange={setMessage} />
        </>
      }
    >
      <div className="w-full max-w-80">
        <Field label={label} {...text}>
          {control === 'input' && <Input key="input" type="url" defaultValue="muetab" />}
          {control === 'textarea' && <Textarea key="textarea" rows={3} />}
          {control === 'select' && (
            <Select value={interval} onChange={setInterval} options={intervals} />
          )}
        </Field>
      </div>
    </Demo>
  );
}

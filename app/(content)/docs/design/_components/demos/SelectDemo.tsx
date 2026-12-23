'use client';

import { useState } from 'react';

import { Select } from '@mue/ui/select';

import { code, element, snippet } from '../code';
import { Demo, Options } from '../Demo';

const topics = ['Architecture', 'Cities', 'Forests', 'Mountains', 'Night', 'Water'];

export function SelectDemo() {
  const [topic, setTopic] = useState('mountains');
  const [disabled, setDisabled] = useState(false);
  const [disabledOption, setDisabledOption] = useState(false);

  const options = topics.map((label) => ({
    value: label.toLowerCase(),
    label,
    disabled: disabledOption && label === 'Night',
  }));

  const list = options.map(
    ({ value, label, disabled: off }) =>
      `  { value: '${value}', label: '${label}'${off ? ', disabled: true' : ''} },`,
  );

  return (
    <Demo
      code={snippet(
        `import { Select } from '@mue/ui/select';`,
        `const [topic, setTopic] = useState('${topic}');`,
        ['const topics = [', ...list, '];'],
        element('Select', {
          label: 'Photo topic',
          value: code('topic'),
          onChange: code('setTopic'),
          options: code('topics'),
          placeholder: topic ? undefined : 'Choose a topic',
          disabled,
        }),
      )}
      controls={
        <Options
          options={[
            {
              label: 'Nothing chosen',
              on: !topic,
              onChange: (on) => setTopic(on ? '' : 'mountains'),
            },
            { label: 'One option disabled', on: disabledOption, onChange: setDisabledOption },
            { label: 'Disabled', on: disabled, onChange: setDisabled },
          ]}
        />
      }
    >
      <Select
        label="Photo topic"
        value={topic}
        onChange={setTopic}
        options={options}
        placeholder="Choose a topic"
        disabled={disabled}
        className="w-56"
      />
    </Demo>
  );
}

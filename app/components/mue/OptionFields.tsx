'use client';

import { Field } from '@mue/ui/field';
import { Input } from '@mue/ui/input';
import { Segmented } from '@mue/ui/segmented';
import { Select } from '@mue/ui/select';
import type { OptionPlace, OptionValue, OptionValues, RecipeOption } from '@mue/widget-kit/recipe';

type OptionFieldsProps = {
  options: RecipeOption[];
  values: OptionValues;
  onChange: (key: string, value: OptionValue) => void;
};

const choicesOf = ({ choices = [] }: RecipeOption) =>
  choices.map((choice) =>
    typeof choice === 'string' ? { value: choice, label: choice } : { ...choice },
  );

function OptionControl({
  option,
  value,
  onChange,
}: {
  option: RecipeOption;
  value: OptionValue;
  onChange: (value: OptionValue) => void;
}) {
  switch (option.type) {
    case 'choice':
      return (
        <Select
          label={option.label}
          value={String(value ?? '')}
          onChange={onChange}
          options={choicesOf(option)}
        />
      );
    case 'switch':
      return (
        <Segmented
          label={option.label}
          value={value ? 'on' : 'off'}
          onChange={(next) => onChange(next === 'on')}
          options={[
            { value: 'on', label: 'On' },
            { value: 'off', label: 'Off' },
          ]}
        />
      );
    case 'place':
      return <Input readOnly value={(value as OptionPlace | null)?.name ?? ''} />;
    default:
      return (
        <Input
          type={option.type === 'number' || option.type === 'date' ? option.type : 'text'}
          value={String(value ?? '')}
          min={option.min}
          max={option.max}
          placeholder={option.placeholder}
          onChange={({ target }) =>
            onChange(option.type === 'number' ? target.valueAsNumber || 0 : target.value)
          }
        />
      );
  }
}

/** The options of a custom widget, to try next to its preview. */
export function OptionFields({ options, values, onChange }: OptionFieldsProps) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {options.map((option) => (
        <Field
          key={option.key}
          label={option.label}
          hint={
            option.hint ??
            (option.type === 'place' ? 'You can search for any town or city in Mue.' : undefined)
          }
        >
          <OptionControl
            option={option}
            value={values[option.key] ?? null}
            onChange={(value) => onChange(option.key, value)}
          />
        </Field>
      ))}
    </div>
  );
}

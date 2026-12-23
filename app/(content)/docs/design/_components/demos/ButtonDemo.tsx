'use client';

import { useState } from 'react';

import { Button, IconButton } from '@mue/ui/button';
import { DownloadIcon, PlusIcon, RotateCcwIcon, Trash2Icon } from 'lucide-react';

import { element, snippet } from '../code';
import { Choice, Demo, Options } from '../Demo';

const examples = {
  primary: { label: 'Add a widget', Icon: PlusIcon, icon: 'PlusIcon' },
  secondary: { label: 'Export settings', Icon: DownloadIcon, icon: 'DownloadIcon' },
  ghost: { label: 'Undo', Icon: RotateCcwIcon, icon: 'RotateCcwIcon' },
  destructive: { label: 'Delete pack', Icon: Trash2Icon, icon: 'Trash2Icon' },
};

const variants = ['primary', 'secondary', 'ghost', 'destructive'] as const;
const sizes = ['sm', 'md', 'lg'] as const;
const contents = [
  { value: 'text', label: 'Text' },
  { value: 'both', label: 'Icon and text' },
  { value: 'icon', label: 'Icon' },
] as const;

export function ButtonDemo() {
  const [variant, setVariant] = useState<(typeof variants)[number]>('primary');
  const [size, setSize] = useState<(typeof sizes)[number]>('md');
  const [content, setContent] = useState<(typeof contents)[number]['value']>('text');
  const [disabled, setDisabled] = useState(false);

  const { label, Icon, icon } = examples[variant];
  const name = content === 'icon' ? 'IconButton' : 'Button';

  const props = {
    variant: variant === 'secondary' ? undefined : variant,
    size: size === 'md' ? undefined : size,
    disabled,
  };

  const source = snippet(
    [
      `import { ${name} } from '@mue/ui/button';`,
      content === 'text' ? '' : `import { ${icon} } from 'lucide-react';`,
    ],
    content === 'icon'
      ? element(name, { label, ...props }, `<${icon} />`)
      : element(name, props, content === 'both' ? [`<${icon} />`, label] : label),
  );

  return (
    <Demo
      code={source}
      controls={
        <>
          <Choice label="Variant" value={variant} options={variants} onChange={setVariant} />
          <Choice
            label="Size"
            value={size}
            onChange={setSize}
            options={[
              { value: 'sm', label: 'Small' },
              { value: 'md', label: 'Medium' },
              { value: 'lg', label: 'Large' },
            ]}
          />
          <Choice label="Content" value={content} options={[...contents]} onChange={setContent} />
          <Options options={[{ label: 'Disabled', on: disabled, onChange: setDisabled }]} />
        </>
      }
    >
      {content === 'icon' ? (
        <IconButton label={label} variant={variant} size={size} disabled={disabled}>
          <Icon />
        </IconButton>
      ) : (
        <Button variant={variant} size={size} disabled={disabled}>
          {content === 'both' && <Icon />}
          {label}
        </Button>
      )}
    </Demo>
  );
}

'use client';

import { useState } from 'react';

import { Segmented } from '@mue/ui/segmented';
import { MonitorIcon, MoonIcon, SunIcon } from 'lucide-react';

import { code, element, snippet } from '../code';
import { Choice, Demo, Options } from '../Demo';

const themes = [
  { value: 'light', label: 'Light', Icon: SunIcon, icon: 'SunIcon' },
  { value: 'dark', label: 'Dark', Icon: MoonIcon, icon: 'MoonIcon' },
  { value: 'system', label: 'System', Icon: MonitorIcon, icon: 'MonitorIcon' },
];

export function SegmentedDemo() {
  const [value, setValue] = useState('light');
  const [count, setCount] = useState<'2' | '3'>('3');
  const [icons, setIcons] = useState(true);

  const shown = themes.slice(0, Number(count));
  const selected = shown.some((theme) => theme.value === value) ? value : 'light';

  return (
    <Demo
      code={snippet(
        [
          `import { Segmented } from '@mue/ui/segmented';`,
          icons
            ? `import { ${shown
                .map(({ icon }) => icon)
                .sort()
                .join(', ')} } from 'lucide-react';`
            : '',
        ],
        `const [theme, setTheme] = useState('${selected}');`,
        element('Segmented', {
          label: 'Theme',
          value: code('theme'),
          onChange: code('setTheme'),
          options: code(
            [
              '[',
              ...shown.map(
                (theme) =>
                  `  { value: '${theme.value}', label: '${theme.label}'${icons ? `, icon: <${theme.icon} />` : ''} },`,
              ),
              ']',
            ].join('\n'),
          ),
        }),
      )}
      controls={
        <>
          <Choice label="Choices" value={count} options={['2', '3']} onChange={setCount} />
          <Options options={[{ label: 'Icons', on: icons, onChange: setIcons }]} />
        </>
      }
    >
      <Segmented
        label="Theme"
        value={selected}
        onChange={setValue}
        options={shown.map(({ value: option, label, Icon }) => ({
          value: option,
          label,
          icon: icons ? <Icon /> : undefined,
        }))}
      />
    </Demo>
  );
}

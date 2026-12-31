'use client';

import { useState } from 'react';

import { TabPanel, Tabs } from '@mue/ui/tabs';

import { code, element, snippet } from '../code';
import { Demo, Options } from '../Demo';

const tabs = [
  { value: 'photos', label: 'Photos', count: 12, text: 'Photo packs you have added.' },
  { value: 'quotes', label: 'Quotes', count: 4, text: 'Quote packs you have added.' },
  { value: 'presets', label: 'Presets', count: 1, text: 'Settings you have saved.' },
];

export function TabsDemo() {
  const [tab, setTab] = useState('photos');
  const [counts, setCounts] = useState(true);

  return (
    <Demo
      className="items-start"
      code={snippet(
        `import { TabPanel, Tabs } from '@mue/ui/tabs';`,
        `const [tab, setTab] = useState('${tab}');`,
        element(
          'Tabs',
          {
            label: 'Library',
            value: code('tab'),
            onChange: code('setTab'),
            tabs: code(
              [
                '[',
                ...tabs.map(
                  ({ value, label, count }) =>
                    `  { value: '${value}', label: '${label}'${counts ? `, count: ${count}` : ''} },`,
                ),
                ']',
              ].join('\n'),
            ),
          },
          tabs.map(({ value, text }) => element('TabPanel', { value }, text)),
        ),
      )}
      controls={<Options options={[{ label: 'Counts', on: counts, onChange: setCounts }]} />}
    >
      <div className="w-full max-w-96">
        <Tabs
          label="Library"
          value={tab}
          onChange={setTab}
          tabs={tabs.map(({ value, label, count }) => ({
            value,
            label,
            count: counts ? count : undefined,
          }))}
        >
          {tabs.map(({ value, text }) => (
            <TabPanel key={value} value={value} className="px-3 py-4 text-(length:--text-body)">
              {text}
            </TabPanel>
          ))}
        </Tabs>
      </div>
    </Demo>
  );
}

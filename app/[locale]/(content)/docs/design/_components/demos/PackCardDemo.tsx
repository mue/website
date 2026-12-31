'use client';

import { useState } from 'react';

import Link from 'next/link';
import { PackCard, packTitleStyles } from '@mue/ui/pack-card';

import { code, element, snippet } from '../code';
import { Demo, Options } from '../Demo';

export function PackCardDemo() {
  const [colour, setColour] = useState(true);
  const [byline, setByline] = useState(true);
  const [dimmed, setDimmed] = useState(false);

  const props = {
    name: 'Seven wonders',
    colour: colour ? '#6c7a92' : undefined,
    byline: byline ? 'by Mue' : undefined,
    caption: 'Photo pack · 24 photos',
    dimmed,
  };

  return (
    <Demo
      code={snippet(
        [`import { PackCard, packTitleStyles } from '@mue/ui/pack-card';`],
        `const title = (
  <a href="/marketplace" className={packTitleStyles}>
    Seven wonders
  </a>
);`,
        element('PackCard', { ...props, title: code('title') }, []),
      )}
      controls={
        <Options
          options={[
            { label: 'Colour', on: colour, onChange: setColour },
            { label: 'Author', on: byline, onChange: setByline },
            { label: 'Turned off', on: dimmed, onChange: setDimmed },
          ]}
        />
      }
    >
      <PackCard
        {...props}
        className="w-52"
        title={
          <Link href="/marketplace" className={packTitleStyles}>
            Seven wonders
          </Link>
        }
      />
    </Demo>
  );
}

'use client';

import { SetupContents } from '@/app/components/mue/SetupContents';
import { SetupPicture } from '@/app/components/mue/SetupPicture';

import { IssueText, Section, fieldId } from './Field';
import { LinkField } from './LinkField';
import type { Draft } from './types';

type SetupSectionProps = {
  draft: Draft;
  onChange: (patch: Partial<Draft>) => void;
};

export function SetupSection({ draft, onChange }: SetupSectionProps) {
  const { setup } = draft;

  return (
    <Section title="Setup">
      <div id={fieldId('setup')} className="flex flex-col gap-3">
        <LinkField
          label={setup ? 'Paste another share link' : 'Paste your share link'}
          hint="In Mue 8, right-click your new tab and choose Share my setup. Your name, notes, todos and location are never in it."
          onRead={(next) => {
            if (!next.widgets && !next.look) return 'This link changes nothing in Mue.';

            const { name, ...rest } = next;
            onChange({ setup: rest, ...(name && !draft.name.trim() && { name }) });
          }}
        />
        <IssueText path="setup" />
      </div>

      {setup && (
        <>
          <SetupPicture
            setup={setup}
            label="Where everything goes in your setup"
            className="overflow-hidden rounded-xl ring-1 ring-border"
          />
          <SetupContents
            setup={setup}
            contentNote="Yours, and everyone who uses the setup will get it. To leave it out, untick it in Mue and share again."
          />
        </>
      )}
    </Section>
  );
}

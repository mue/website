'use client';

import { SetupContents } from '@/app/components/mue/SetupContents';
import { SetupPicture } from '@/app/components/mue/SetupPicture';

import { IssueText, Section, fieldId } from './Field';
import { LinkField } from './LinkField';
import type { Draft } from './types';
import { useI18n } from '@/app/lib/i18n/client';

type SetupSectionProps = {
  draft: Draft;
  onChange: (patch: Partial<Draft>) => void;
};

export function SetupSection({ draft, onChange }: SetupSectionProps) {
  const { t } = useI18n();
  const { setup } = draft;

  return (
    <Section title={t('create.setup.title')}>
      <div id={fieldId('setup')} className="flex flex-col gap-3">
        <LinkField
          label={t(setup ? 'create.setup.another' : 'create.setup.link')}
          hint={t('create.setup.hint')}
          onRead={(next) => {
            if (!next.widgets && !next.look) return t('create.setup.nothing');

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
            label={t('create.setup.where')}
            className="overflow-hidden rounded-xl ring-1 ring-border"
          />
          <SetupContents setup={setup} contentNote={t('create.setup.note')} />
        </>
      )}
    </Section>
  );
}

'use client';

import { useState } from 'react';
import { Field } from '@mue/ui/field';
import { Input } from '@mue/ui/input';
import { readShare, ShareError } from '@mue/widget-kit/link';
import type { Setup } from '@mue/widget-kit/setup';
import { useI18n } from '@/app/lib/i18n/client';
import { DEFAULT_LOCALE } from '@/app/lib/i18n/locales';

type LinkFieldProps = {
  label: string;
  hint: string;
  onRead: (setup: Setup) => string | undefined;
};

export function LinkField({ label, hint, onRead }: LinkFieldProps) {
  const { t } = useI18n();
  const [text, setText] = useState('');
  const [error, setError] = useState<string>();

  const read = (next: string) => {
    setText(next);
    setError(undefined);
    if (!next.trim()) return;

    try {
      const problem = onRead(readShare(next).setup);
      if (problem) setError(problem);
      else setText('');
    } catch (failure) {
      setError(
        failure instanceof ShareError && t.locale === DEFAULT_LOCALE
          ? failure.message
          : t('create.link.unreadable'),
      );
    }
  };

  return (
    <Field label={label} hint={hint} error={error}>
      <Input
        value={text}
        onChange={({ target }) => read(target.value)}
        placeholder="https://share.muetab.com/#…"
        autoComplete="off"
        spellCheck={false}
      />
    </Field>
  );
}

'use client';

import { useState } from 'react';
import { Field } from '@mue/ui/field';
import { Input } from '@mue/ui/input';
import { readShare, ShareError } from '@mue/widget-kit/link';
import type { Setup } from '@mue/widget-kit/setup';

type LinkFieldProps = {
  label: string;
  hint: string;
  onRead: (setup: Setup) => string | undefined;
};

/** Reads a share link as soon as it is pasted. It never leaves the page. */
export function LinkField({ label, hint, onRead }: LinkFieldProps) {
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
      setError(failure instanceof ShareError ? failure.message : 'This link could not be read.');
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

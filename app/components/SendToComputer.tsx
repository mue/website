'use client';

import { useState } from 'react';

import { Check, Share } from 'lucide-react';

import { Button } from '@/app/components/ui/Button';

const SHARED = {
  title: 'Mue: a new tab page for your computer',
  url: 'https://muetab.com/download',
};

/** Opens the phone's own share sheet, so nobody has to give us an address to get the link. */
export function SendToComputer() {
  const [copied, setCopied] = useState(false);

  const send = async () => {
    if (typeof navigator.share === 'function') {
      await navigator.share(SHARED).catch(() => {});
      return;
    }

    await navigator.clipboard.writeText(SHARED.url);
    setCopied(true);
  };

  return (
    <Button size="lg" onClick={send}>
      {copied ? <Check className="h-5 w-5" /> : <Share className="h-5 w-5" />}
      <span aria-live="polite">{copied ? 'Link copied' : 'Send the link to my computer'}</span>
    </Button>
  );
}

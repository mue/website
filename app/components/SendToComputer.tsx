'use client';

import { useState } from 'react';

import { Check, Share } from 'lucide-react';

import { Button } from '@/app/components/ui/Button';
import { useI18n } from '@/app/lib/i18n/client';

const ADDRESS = 'https://muetab.com/download';

export function SendToComputer() {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);

  const send = async () => {
    if (typeof navigator.share === 'function') {
      await navigator.share({ title: t('common.share_title'), url: ADDRESS }).catch(() => {});
      return;
    }

    await navigator.clipboard.writeText(ADDRESS);
    setCopied(true);
  };

  return (
    <Button size="lg" onClick={send}>
      {copied ? <Check className="h-5 w-5" /> : <Share className="h-5 w-5" />}
      <span aria-live="polite">{copied ? t('common.link_copied') : t('common.send_link')}</span>
    </Button>
  );
}

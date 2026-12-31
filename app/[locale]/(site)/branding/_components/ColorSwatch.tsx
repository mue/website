'use client';

import { popStyles } from '@mue/ui/motion-styles';
import { useState } from 'react';

import { Check, Copy } from 'lucide-react';
import { useI18n } from '@/app/lib/i18n/client';

export function ColorSwatch({ name, hex }: { name: string; hex: string }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(hex);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={t('branding.colour.copy', { name, hex })}
      className="group block w-full rounded-xl bg-card p-2 text-left shadow-[0_0_0_1px_var(--border)] transition-[box-shadow,transform] hover:shadow-[0_0_0_1px_var(--input)] active:scale-[0.98]"
    >
      <span className="block h-20 rounded-lg" style={{ backgroundColor: hex }} />

      <span className="flex items-center justify-between gap-2 px-1.5 pt-3 pb-1">
        <span>
          <span className="block text-sm font-medium text-foreground">{name}</span>
          <span className="block font-mono text-xs text-muted-foreground">{hex}</span>
        </span>
        <span aria-live="polite" className="text-muted-foreground group-hover:text-foreground">
          {copied ? (
            <Check className={`size-4 text-brand-ink ${popStyles}`} />
          ) : (
            <Copy className="size-4" />
          )}
        </span>
      </span>
    </button>
  );
}

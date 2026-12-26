'use client';

import { useState } from 'react';

import { Menu, type MenuItem } from '@mue/ui/menu';
import { popStyles } from '@mue/ui/motion-styles';
import { Check, ChevronDown, Copy, Download, FileText, MessageCircle } from 'lucide-react';

import { Button } from '@/app/components/ui/Button';

import { markdownUrl } from '@/app/lib/markdown';
import { cn } from '@/app/lib/utils';

/** Safari only copies what a click asked for, so the text is handed over as a promise. */
async function copyText(address: string) {
  const text = fetch(address).then(async (response) => {
    if (!response.ok) throw new Error(`${response.status} from ${address}`);
    return new Blob([await response.text()], { type: 'text/plain' });
  });

  await navigator.clipboard.write([new ClipboardItem({ 'text/plain': text })]);
}

function download(address: string) {
  const link = document.createElement('a');

  link.href = address;
  link.download = address.split('/').at(-1)!;
  link.click();
}

const newTab = { target: '_blank' } as const;

/** Copies a page as Markdown, or opens it in an AI assistant. */
export function CopyPage({ path }: { path: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  const address = `${path}.md`;
  const question = encodeURIComponent(
    `Read ${markdownUrl(path)} so I can ask you questions about it.`,
  );

  const copy = async () => {
    try {
      await copyText(address);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }

    setTimeout(() => setStatus('idle'), 2000);
  };

  const items: MenuItem[] = [
    { label: 'View as Markdown', icon: <FileText />, href: address, ...newTab },
    { label: 'Download Markdown', icon: <Download />, onSelect: () => download(address) },
    'separator',
    {
      label: 'Open in ChatGPT',
      icon: <MessageCircle />,
      href: `https://chatgpt.com/?hints=search&q=${question}`,
      ...newTab,
    },
    {
      label: 'Open in Claude',
      icon: <MessageCircle />,
      href: `https://claude.ai/new?q=${question}`,
      ...newTab,
    },
  ];

  const label = { idle: 'Copy page', copied: 'Copied', failed: 'Couldn’t copy' }[status];

  return (
    <div className="flex">
      <Button variant="outline" size="sm" className="rounded-r-none" onClick={copy}>
        {status === 'copied' ? (
          <Check className={cn('size-4', popStyles)} />
        ) : (
          <Copy className="size-4" />
        )}
        <span aria-live="polite">{label}</span>
      </Button>

      <Menu
        align="start"
        items={items}
        trigger={
          <Button
            variant="outline"
            size="sm"
            className="-ml-px rounded-l-none px-2"
            aria-label="More ways to use this page"
          >
            <ChevronDown className="size-4" />
          </Button>
        }
      />
    </div>
  );
}

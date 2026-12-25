'use client';

import { popStyles } from '@mue/ui/motion-styles';
import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { Button } from '@/app/components/ui/Button';
import { Tooltip, TooltipProvider } from '@/app/components/ui/Tooltip';
import { cn } from '@/app/lib/utils';

interface CopyButtonProps {
  text: string;
  className?: string;
  size?: 'default' | 'sm' | 'lg' | 'icon';
  variant?: 'default' | 'outline' | 'ghost' | 'secondary';
  showText?: boolean;
}

export function CopyButton({
  text,
  className,
  size = 'icon',
  variant = 'ghost',
  showText = false,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <TooltipProvider delayDuration={300}>
      <Tooltip content={copied ? 'Copied!' : 'Copy to clipboard'}>
        <Button
          variant={variant}
          size={size}
          onClick={handleCopy}
          className={cn('transition-all', className)}
        >
          {copied ? (
            <>
              <Check className={cn('h-4 w-4', popStyles)} />
              {showText && <span>Copied!</span>}
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              {showText && <span>Copy</span>}
            </>
          )}
        </Button>
      </Tooltip>
    </TooltipProvider>
  );
}

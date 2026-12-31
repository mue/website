'use client';

import { useWords } from '@/app/lib/words/use-words';
import { useState } from 'react';

import { Check, Copy, Share2 } from 'lucide-react';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/app/components/ui/Dialog';
import { FacebookIcon, RedditIcon, XIcon } from '@/app/components/BrandIcons';
import { Button } from '@/app/components/ui/Button';
import { Tooltip } from '@/app/components/ui/Tooltip';
import { useI18n } from '@/app/lib/i18n/client';

interface ShareModalProps {
  url: string;
  title: string;
  description?: string;
  trigger?: React.ReactNode;
  tooltip?: string;
  isEmbed?: boolean;
}

export function ShareModal({
  url,
  title,
  description,
  trigger,
  tooltip,
  isEmbed = false,
}: ShareModalProps) {
  const { say } = useWords();
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: description,
          url,
        });

        setOpen(false);
      } catch (error) {
        if ((error as Error).name !== 'AbortError') {
          console.error('Share failed:', error);
        }
      }
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      try {
        const textArea = document.createElement('textarea');
        textArea.value = url;
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        textArea.style.top = '-9999px';

        document.body.appendChild(textArea);

        textArea.focus();
        textArea.select();

        const successful = document.execCommand('copy');
        document.body.removeChild(textArea);

        if (successful) {
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        }
      } catch (fallbackError) {
        console.error('Copy failed:', fallbackError);
      }
    }
  };

  const shareToSocial = (platform: 'twitter' | 'facebook' | 'reddit') => {
    const urlWithUtm = new URL(url);
    urlWithUtm.searchParams.set('utm_source', platform);
    urlWithUtm.searchParams.set('utm_medium', 'social');
    urlWithUtm.searchParams.set('utm_campaign', 'marketplace_share');

    const encodedUrl = encodeURIComponent(urlWithUtm.toString());
    const encodedTitle = encodeURIComponent(title);

    const urls = {
      twitter: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      reddit: `https://reddit.com/submit?url=${encodedUrl}&title=${encodedTitle}`,
    };

    window.open(urls[platform], '_blank');
  };

  const hasNativeShare = typeof navigator !== 'undefined' && 'share' in navigator;

  const dialogTrigger = (
    <DialogTrigger asChild>
      {trigger || (
        <Button variant="outline" size="sm" className="gap-2">
          <Share2 className="h-4 w-4" />
          {t('market.share.button')}
        </Button>
      )}
    </DialogTrigger>
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {tooltip ? <Tooltip content={tooltip}>{dialogTrigger}</Tooltip> : dialogTrigger}

      <DialogContent className={isEmbed ? 'top-[10%] translate-y-0' : ''}>
        <DialogHeader className="text-left">
          <DialogTitle>{say('discover.share.title')}</DialogTitle>
          <DialogDescription className="line-clamp-2">
            {say('discover.share.description')}
          </DialogDescription>
        </DialogHeader>

        <div className="flex min-w-0 flex-col gap-4">
          {hasNativeShare && !isEmbed && (
            <Button onClick={handleNativeShare} className="w-full gap-2" variant="default">
              <Share2 className="h-4 w-4" />
              {t('market.share.via')}
            </Button>
          )}

          <div className="flex items-center gap-2">
            <div className="min-w-0 flex-1 h-(--size-control) truncate rounded-(--radius-control) bg-muted px-3 text-(length:--text-body) leading-(--size-control)">
              {url}
            </div>

            <Button
              onClick={handleCopyLink}
              variant={copied ? 'default' : 'outline'}
              className="gap-2 shrink-0"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  {say('discover.share.copied')}
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  {say('discover.share.copy')}
                </>
              )}
            </Button>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground">
              {say('discover.share.social')}
            </p>

            <div className="grid grid-cols-3 gap-2">
              <Button
                onClick={() => shareToSocial('twitter')}
                variant="outline"
                className="gap-1.5 text-xs h-9"
                size="sm"
              >
                <XIcon className="h-3.5 w-3.5" />X
              </Button>
              <Button
                onClick={() => shareToSocial('facebook')}
                variant="outline"
                className="gap-1.5 text-xs h-9"
                size="sm"
              >
                <FacebookIcon className="h-3.5 w-3.5" />
                Facebook
              </Button>
              <Button
                onClick={() => shareToSocial('reddit')}
                variant="outline"
                className="gap-1.5 text-xs h-9"
                size="sm"
              >
                <RedditIcon className="h-3.5 w-3.5" />
                Reddit
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

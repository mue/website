'use client';

import { AlertCircle, CheckCircle2, Download, TriangleAlert, X } from 'lucide-react';

import { GitHubIcon } from '@/app/components/BrandIcons';
import { Button } from '@/app/components/ui/Button';
import { cn } from '@/app/lib/utils';

import type { Issue } from './pack';

type ReadinessBarProps = {
  issues: Issue[];
  onShowNext: () => void;
  onDownload: () => void;
  onSubmit: () => void;
  /** After Submit: how the pack reached GitHub, so the note can say what to do there. */
  submitted: 'prefilled' | 'upload' | null;
  onDismissSubmitted: () => void;
};

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export function ReadinessBar({
  issues,
  onShowNext,
  onDownload,
  onSubmit,
  submitted,
  onDismissSubmitted,
}: ReadinessBarProps) {
  const errors = issues.filter((i) => i.level === 'error').length;
  const warnings = issues.length - errors;

  return (
    <div className="sticky bottom-0 z-20 -mt-4 pb-4 embed:pb-3">
      {submitted && (
        <div
          role="status"
          className="mb-2 flex items-start gap-3 rounded-xl bg-card p-4 text-sm shadow-[0_8px_24px_-12px_rgba(0,0,0,0.3)] ring-1 ring-border"
        >
          <GitHubIcon className="mt-0.5 size-4 shrink-0" />
          <p className="flex-1 text-pretty text-muted-foreground">
            {submitted === 'prefilled' ? (
              <>
                GitHub has opened in a new tab with your pack filled in. Sign in, commit the file
                (GitHub forks the marketplace for you), then open the pull request.
              </>
            ) : (
              <>
                Your pack is too big to fill in for you, so it’s been downloaded. Drag it into the
                GitHub tab, commit it, then open the pull request.
              </>
            )}{' '}
            The Mue team reviews each submission before it’s listed.
          </p>
          <Button
            variant="ghost"
            size="icon"
            className="-mt-1 -mr-1 size-7 shrink-0"
            onClick={onDismissSubmitted}
            aria-label="Dismiss"
          >
            <X />
          </Button>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 rounded-xl bg-card/90 p-2 pl-3.5 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.3)] ring-1 ring-border backdrop-blur-md">
        <div className="flex min-w-0 items-center gap-2.5" aria-live="polite">
          {errors > 0 ? (
            <AlertCircle className="size-4 shrink-0 text-destructive" aria-hidden />
          ) : warnings > 0 ? (
            <TriangleAlert className="size-4 shrink-0 text-chart-2" aria-hidden />
          ) : (
            <CheckCircle2 className="size-4 shrink-0 text-brand-ink" aria-hidden />
          )}
          <p className="text-sm">
            {errors > 0 ? (
              <>
                <span className="font-semibold">{plural(errors, 'fix', 'fixes')}</span>
                <span className="text-muted-foreground"> before submitting</span>
              </>
            ) : (
              <>
                <span className="font-semibold">Ready to submit</span>
                {warnings > 0 && (
                  <span className="text-muted-foreground">
                    {' '}
                    · {plural(warnings, 'suggestion', 'suggestions')}
                  </span>
                )}
              </>
            )}
          </p>
          {issues.length > 0 && (
            <Button variant="link" size="sm" className="h-7 px-1.5" onClick={onShowNext}>
              Show {errors > 0 ? 'next' : warnings === 1 ? 'it' : 'next'}
            </Button>
          )}
        </div>

        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={onDownload}
            aria-label="Download pack file"
            title="Download pack file"
          >
            <Download />
          </Button>
          <Button
            onClick={onSubmit}
            disabled={errors > 0}
            className={cn(errors > 0 && 'disabled:opacity-40')}
          >
            <GitHubIcon className="size-4" />
            Submit on GitHub
          </Button>
        </div>
      </div>
    </div>
  );
}

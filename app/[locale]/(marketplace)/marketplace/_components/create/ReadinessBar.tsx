'use client';

import { AlertCircle, CheckCircle2, Download, TriangleAlert, X } from 'lucide-react';

import { GitHubIcon } from '@/app/components/BrandIcons';
import { Button } from '@/app/components/ui/Button';
import { cn } from '@/app/lib/utils';

import type { Issue } from './pack';
import { T } from '@/app/lib/i18n/client';
import { useI18n } from '@/app/lib/i18n/client';

type ReadinessBarProps = {
  issues: Issue[];
  onShowNext: () => void;
  onDownload: () => void;
  onSubmit: () => void;
  submitted: 'prefilled' | 'upload' | null;
  onDismissSubmitted: () => void;
};

export function ReadinessBar({
  issues,
  onShowNext,
  onDownload,
  onSubmit,
  submitted,
  onDismissSubmitted,
}: ReadinessBarProps) {
  const { t } = useI18n();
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
            {submitted === 'prefilled'
              ? t('create.readiness.github_prefilled')
              : t('create.readiness.github_upload')}{' '}
            {t('create.readiness.review')}
          </p>
          <Button
            variant="ghost"
            size="icon"
            className="-mt-1 -mr-1 size-7 shrink-0"
            onClick={onDismissSubmitted}
            aria-label={t('create.readiness.dismiss')}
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
                <T
                  id="create.readiness.before"
                  values={{
                    fixes: (
                      <span className="font-semibold">
                        {t('create.readiness.fixes', { count: errors })}
                      </span>
                    ),
                  }}
                />
              </>
            ) : (
              <>
                <span className="font-semibold">{t('create.readiness.ready')}</span>
                {warnings > 0 && (
                  <span className="text-muted-foreground">
                    {' '}
                    · {t('create.readiness.suggestions', { count: warnings })}
                  </span>
                )}
              </>
            )}
          </p>
          {issues.length > 0 && (
            <Button variant="link" size="sm" className="h-7 px-1.5" onClick={onShowNext}>
              {errors === 0 && warnings === 1
                ? t('create.readiness.show_it')
                : t('create.readiness.show_next')}
            </Button>
          )}
        </div>

        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={onDownload}
            aria-label={t('create.readiness.download')}
            title={t('create.readiness.download')}
          >
            <Download />
          </Button>
          <Button
            onClick={onSubmit}
            disabled={errors > 0}
            className={cn(errors > 0 && 'disabled:opacity-40')}
          >
            <GitHubIcon className="size-4" />
            {t('create.readiness.submit')}
          </Button>
        </div>
      </div>
    </div>
  );
}

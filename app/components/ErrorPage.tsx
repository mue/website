'use client';

import Link from '@/app/components/Link';

import { Button } from '@/app/components/ui/Button';
import { StatusPage } from '@/app/components/StatusPage';
import { useI18n } from '@/app/lib/i18n/client';

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export function ErrorPage({ error, reset }: ErrorPageProps) {
  const { t } = useI18n();

  return (
    <StatusPage
      code="500"
      title={t('errors.something_wrong.title')}
      description={t('errors.something_wrong.description')}
      actions={
        <>
          <Button size="lg" onClick={reset}>
            {t('errors.something_wrong.retry')}
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/">{t('errors.return_home')}</Link>
          </Button>
        </>
      }
    >
      {process.env.NODE_ENV === 'development' && (
        <pre className="mt-10 w-full overflow-x-auto rounded-md bg-muted p-4 text-left text-xs text-muted-foreground">
          {error.message}
          {error.digest && `\nDigest: ${error.digest}`}
        </pre>
      )}
    </StatusPage>
  );
}

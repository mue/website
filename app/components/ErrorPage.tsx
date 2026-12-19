'use client';

import Link from 'next/link';

import { Button } from '@/app/components/ui/Button';
import { StatusPage } from '@/app/components/StatusPage';

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <StatusPage
      code="500"
      title="Something went wrong"
      description="We're on it. Try again in a moment."
      actions={
        <>
          <Button size="lg" onClick={reset}>
            Try again
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/">Return home</Link>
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

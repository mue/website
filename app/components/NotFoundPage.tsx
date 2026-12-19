import Link from 'next/link';

import { Button } from '@/app/components/ui/Button';
import { StatusPage } from '@/app/components/StatusPage';

export function NotFoundPage() {
  return (
    <StatusPage
      code="404"
      title="Page not found"
      description="The page you're looking for doesn't exist or has moved."
      actions={
        <Button size="lg" asChild>
          <Link href="/">Return home</Link>
        </Button>
      }
    />
  );
}

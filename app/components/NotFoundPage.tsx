import Link from '@/app/components/Link';

import { Button } from '@/app/components/ui/Button';
import { StatusPage } from '@/app/components/StatusPage';
import { T } from '@/app/lib/i18n/client';

export function NotFoundPage() {
  return (
    <StatusPage
      code="404"
      title={<T id="errors.not_found.title" />}
      description={<T id="errors.not_found.description" />}
      actions={
        <Button size="lg" asChild>
          <Link href="/">
            <T id="errors.return_home" />
          </Link>
        </Button>
      }
    />
  );
}

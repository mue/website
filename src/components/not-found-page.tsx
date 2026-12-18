import { Link } from '@tanstack/react-router';

import { ArrowLeft } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { COVER_PHOTOS } from '@/components/home/cover';
import { MueTabError } from '@/components/mue-tab-error';

export function NotFoundPage() {
  return (
    <MueTabError
      clock="404"
      greeting="Page not found"
      quote="Not all those who wander are lost."
      quoteAuthor="J.R.R. Tolkien"
      photo={COVER_PHOTOS[5]}
      actions={
        <Button variant="brand" size="lg" asChild>
          <Link to="/">
            <ArrowLeft className="h-4 w-4" />
            Return home
          </Link>
        </Button>
      }
    >
      <p className="mt-6 max-w-md text-base text-white/85">
        The page you&apos;re looking for doesn&apos;t exist (or it moved).
      </p>
    </MueTabError>
  );
}

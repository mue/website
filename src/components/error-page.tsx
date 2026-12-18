import { Link } from '@tanstack/react-router';

import { ArrowLeft, RefreshCw } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { COVER_PHOTOS } from '@/components/home/cover';
import { MueTabError } from '@/components/mue-tab-error';

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <MueTabError
      clock="500"
      greeting="Something went wrong"
      quote="Our greatest glory is not in never falling, but in rising every time we fall."
      quoteAuthor="Oliver Goldsmith"
      photo={COVER_PHOTOS[1]}
      actions={
        <>
          <Button variant="brand" size="lg" onClick={reset}>
            <RefreshCw className="h-4 w-4" />
            Try again
          </Button>
          <Button
            size="lg"
            asChild
            className="bg-black/70 text-white shadow-[0_0_0_1px_#484848] backdrop-blur-[15px] hover:bg-black/80"
          >
            <Link to="/">
              <ArrowLeft className="h-4 w-4" />
              Return home
            </Link>
          </Button>
        </>
      }
    >
      <p className="mt-6 max-w-md text-base text-white/85">
        We will sort it! In the meantime, you can try refreshing the page to see if that helps.
      </p>

      {process.env.NODE_ENV === 'development' && (
        <div className="mt-6 w-full max-w-xl rounded-xl bg-black/70 p-4 text-left shadow-[0_0_0_1px_#484848] backdrop-blur-[15px] [text-shadow:none]">
          <p className="mb-2 text-xs font-semibold tracking-widest text-[#ff7a4d] uppercase">
            Dev error details
          </p>
          <pre className="overflow-x-auto text-xs text-[#a0a0a0]">
            {error.message}
            {error.digest && `\nDigest: ${error.digest}`}
          </pre>
        </div>
      )}
    </MueTabError>
  );
}

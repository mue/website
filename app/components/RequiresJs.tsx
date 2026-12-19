import type { ReactNode } from 'react';

/** Hides children when JavaScript is off and shows `message` in their place. */
export function RequiresJs({ message, children }: { message: ReactNode; children: ReactNode }) {
  return (
    <>
      <div data-js-only className="contents">
        {children}
      </div>
      <noscript>
        <div className="mx-auto my-16 max-w-xl rounded-xl bg-card p-6 text-muted-foreground shadow-[0_0_0_1px_var(--border)]">
          {message}
        </div>
      </noscript>
    </>
  );
}

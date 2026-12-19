import type { ReactNode } from 'react';

/**
 * Fades a route's content in, used by the template.tsx files so it replays on navigation.
 * Each template remounts only when its own child segment changes, hence one per section.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return <div className="animate-page-in">{children}</div>;
}

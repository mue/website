import { ViewTransition, type ReactNode } from 'react';

/**
 * Crossfades a route's content via React 19.3 `<ViewTransition>` (native View Transitions API),
 * used by the template.tsx files so each section animates when its child segment changes.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-fade" exit="page-fade" default="none">
      {children}
    </ViewTransition>
  );
}

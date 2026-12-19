import type { ReactNode } from 'react';

interface BlogListHeaderProps {
  title: ReactNode;
  description: ReactNode;
  children?: ReactNode;
}

/** Heading block shared by the blog's listing pages; `children` sits opposite on wide screens. */
export function BlogListHeader({ title, description, children }: BlogListHeaderProps) {
  return (
    <header className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-3xl">
        <h1 className="font-display text-balance text-[2.75rem] text-foreground sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        <p className="mt-6 max-w-xl text-pretty text-base text-muted-foreground sm:text-lg">
          {description}
        </p>
      </div>
      {children}
    </header>
  );
}

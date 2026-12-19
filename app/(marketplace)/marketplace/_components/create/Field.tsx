'use client';

import { createContext, useContext, type ReactNode } from 'react';
import { AlertCircle, TriangleAlert } from 'lucide-react';

import { cn } from '@/app/lib/utils';

import type { Issue } from './pack';

type CreatorContextValue = {
  /** The first issue on this exact field, once the author has left it or asked to see them all. */
  issueAt: (path: string) => Issue | undefined;
  /** Every issue at or under a path, shown or not: for markers on rows and cells. */
  issuesUnder: (path: string) => Issue[];
  focusPath: (path: string) => void;
  blurPath: (path: string) => void;
};

export const CreatorContext = createContext<CreatorContextValue | null>(null);

export function useCreator() {
  const ctx = useContext(CreatorContext);
  if (!ctx) throw new Error('useCreator outside CreatorContext');
  return ctx;
}

/** The id a field's input carries, so an issue can send focus straight to it. */
export function fieldId(path: string) {
  return `pack-${path.replace(/\./g, '-')}`;
}

/** Focus handlers that tell the pack file which field is being edited. */
export function useFieldEvents(path: string) {
  const { focusPath, blurPath, issueAt } = useCreator();
  const issue = issueAt(path);
  return {
    id: fieldId(path),
    onFocus: () => focusPath(path),
    onBlur: () => blurPath(path),
    'aria-invalid': issue?.level === 'error' || undefined,
    'aria-describedby': issue ? `${fieldId(path)}-issue` : undefined,
  };
}

export function IssueText({ path, className }: { path: string; className?: string }) {
  const issue = useCreator().issueAt(path);
  if (!issue) return null;
  const Icon = issue.level === 'error' ? AlertCircle : TriangleAlert;
  return (
    <p
      id={`${fieldId(path)}-issue`}
      className={cn(
        'flex items-start gap-1.5 text-xs leading-snug',
        issue.level === 'error' ? 'text-destructive' : 'text-muted-foreground',
        className,
      )}
    >
      <Icon
        aria-hidden
        className={cn('mt-px size-3.5 shrink-0', issue.level === 'warning' && 'text-chart-2')}
      />
      {issue.message}
    </p>
  );
}

type FieldProps = {
  path: string;
  label: string;
  optional?: boolean;
  hint?: ReactNode;
  className?: string;
  children: ReactNode;
};

export function Field({ path, label, optional, hint, className, children }: FieldProps) {
  const hasIssue = Boolean(useCreator().issueAt(path));
  return (
    <div className={cn('flex min-w-0 flex-col gap-1.5', className)}>
      <label htmlFor={fieldId(path)} className="flex items-baseline gap-2 text-sm font-medium">
        {label}
        {optional && <span className="text-xs font-normal text-muted-foreground">Optional</span>}
      </label>
      {children}
      <IssueText path={path} />
      {hint && !hasIssue && (
        <p className="text-xs leading-snug text-muted-foreground">{hint}</p>
      )}
    </div>
  );
}

/** A form section: a heading that says what it is, and its fields. */
export function Section({
  title,
  aside,
  children,
}: {
  title: string;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-5">
      <div className="flex min-h-8 flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
        {aside}
      </div>
      {children}
    </section>
  );
}

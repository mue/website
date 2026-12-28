'use client';

import { Fragment, type ReactNode } from 'react';

import { useEmbed } from '@/app/lib/embed-context';

import type { WordKey } from './english';
import { useWords } from './use-words';
import { formFor, partsOf } from './words';

type SayProps = { id: WordKey; values?: Record<string, ReactNode> };

export function Say({ id, values = {} }: SayProps) {
  const { words } = useEmbed();
  const text = formFor(words, id, typeof values.count === 'number' ? values.count : undefined);

  return partsOf(text).map((part, index) => (
    <Fragment key={index}>{values[part.slice(1, -1)] ?? part}</Fragment>
  ));
}

export function ItemName({ item }: { item: Parameters<ReturnType<typeof useWords>['nameOf']>[0] }) {
  return useWords().nameOf(item);
}

export function TypeOf({ type }: { type: string }) {
  return useWords().typeOf(type);
}

export function CategoriesOf({ types, separator }: { types: string[]; separator: string }) {
  const { categoryOf } = useWords();

  return [...new Set(types.map(categoryOf))].join(separator);
}

export function ContentsOf({
  item,
}: {
  item: Parameters<ReturnType<typeof useWords>['contentsOf']>[0];
}) {
  return useWords().contentsOf(item);
}

export function DateOf({ value, fallback }: { value: string; fallback: string }) {
  const { language } = useWords();

  if (!language) {
    return fallback;
  }

  try {
    return new Date(value).toLocaleDateString(language, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'UTC',
    });
  } catch {
    return fallback;
  }
}

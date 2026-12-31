import { useEmbed } from '@/app/lib/embed-context';
import { useI18n } from '@/app/lib/i18n/client';

import type { Words } from './words';

// Mue's own words win in Discover, whose pages have no language of their own
export function useWordSource(): Words | null {
  const { isEmbed, words } = useEmbed();
  const { locale, messages } = useI18n();

  const own = messages && { language: locale, words: messages.marketplace };

  return words ?? (isEmbed ? null : (own ?? null));
}

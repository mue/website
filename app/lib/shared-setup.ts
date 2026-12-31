import { readPicture } from '@mue/widget-kit/link';

import { inEnglish, type Translate } from '@/app/lib/i18n/translate';
import { describeShared } from '@/app/lib/setup-words';

export function readShared(see: string | string[] | undefined, t: Translate = inEnglish) {
  if (typeof see !== 'string' || !see) return null;

  try {
    return { code: see, ...describeShared(readPicture(see), t) };
  } catch {
    return null;
  }
}

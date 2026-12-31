import { readPicture } from '@mue/widget-kit/link';

import { describeShared } from '@/app/lib/setup-words';

export const SHARED = {
  title: 'A Mue setup, shared with you',
  description: 'See what’s in it, then add it to your new tab.',
};

export function readShared(see: string | string[] | undefined) {
  if (typeof see !== 'string' || !see) return null;

  try {
    return { code: see, ...describeShared(readPicture(see)) };
  } catch {
    return null;
  }
}

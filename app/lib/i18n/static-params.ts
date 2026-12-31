import { DEFAULT_LOCALE } from './locales';

type Params = Record<string, string | string[]>;

// For what is only made in English: docs, the blog and link card pictures
export function inEnglish(make: () => Params[] | Promise<Params[]> = () => [{}]) {
  return async () => (await make()).map((params) => ({ ...params, locale: DEFAULT_LOCALE }));
}

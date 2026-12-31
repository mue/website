import languages from './languages.json';

export const DEFAULT_LOCALE = 'en-GB';

export const LOCALES = (process.env.SITE_LOCALES || DEFAULT_LOCALE).split(',');

const RIGHT_TO_LEFT = ['ar', 'arz', 'azb', 'ckb', 'fa', 'he', 'ps', 'ur', 'yi'];
const ENGLISH_ONLY = /^\/(api|blog|dmca|docs|license|og|privacy)(?=$|[/?#])/;

export const isLocale = (value: string) => LOCALES.includes(value);

export const directionOf = (locale: string) =>
  RIGHT_TO_LEFT.includes(locale.split('-')[0]!) ? 'rtl' : 'ltr';

export const htmlLang = (locale: string) => (locale === DEFAULT_LOCALE ? 'en' : locale);

export function nameOfLocale(locale: string) {
  return languages.find(({ value }) => value === locale)?.name ?? locale;
}

export function localizedPath(path: string, locale: string, locales = LOCALES) {
  const [pathname = ''] = path.split(/[?#]/);
  const prefix = pathname.split('/')[1] ?? '';

  const isPage = path.startsWith('/') && !path.startsWith('//') && !/\.[^/]*$/.test(pathname);

  if (locale === DEFAULT_LOCALE || !isPage || ENGLISH_ONLY.test(path) || locales.includes(prefix)) {
    return path;
  }

  return pathname === '/' ? `/${locale}${path.slice(1)}` : `/${locale}${path}`;
}

export function languagesOf(path: string, locales = LOCALES) {
  if (locales.length < 2 || localizedPath(path, '-', []) === path) {
    return undefined;
  }

  return Object.fromEntries([
    ...locales.map((locale) => [htmlLang(locale), localizedPath(path, locale, locales)]),
    ['x-default', path],
  ]);
}

export function alternatesFor(path: string, locale: string) {
  const languages = languagesOf(path);

  return { canonical: localizedPath(path, locale), ...(languages && { languages }) };
}

export function plainPath(path: string, locales = LOCALES) {
  const [, prefix = '', ...rest] = path.split('/');

  return locales.includes(prefix) ? `/${rest.join('/')}` : path;
}

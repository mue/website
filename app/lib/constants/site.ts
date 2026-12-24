export const SITE_URL = 'https://muetab.com';

export const SITE_DESCRIPTION =
  'Mue is a free, open-source new tab extension for Chrome, Edge and Firefox. Photos, a clock, weather, quotes, quick links, notes and a to-do list, with no account.';

/** Set to true when version 8 is in the stores: pages stop calling its features unreleased. */
export const MUE_8_IS_OUT: boolean = false;

export const OG_DEFAULTS = {
  type: 'website' as const,
  locale: 'en_GB',
  siteName: 'Mue',
};

export const TWITTER_DEFAULTS = {
  card: 'summary_large_image' as const,
  site: '@getmue',
};

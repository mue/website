import { SITE_URL } from '@/app/lib/constants/site';

/** The Markdown of a page, which scripts/markdown-pages.mjs writes. */
export const markdownUrl = (path: string) => `${SITE_URL}${path}.md`;

/** Tells crawlers and AI assistants that a page has a Markdown version. */
export const markdownAlternate = (path: string) => ({
  types: { 'text/markdown': markdownUrl(path) },
});

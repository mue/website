import { SITE_URL } from '@/app/lib/constants/site';

export const markdownUrl = (path: string) => `${SITE_URL}${path}.md`;

export const markdownAlternate = (path: string) => ({
  types: { 'text/markdown': markdownUrl(path) },
});

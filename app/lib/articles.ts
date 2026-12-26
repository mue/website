import { contentFiles } from '@/app/lib/content.generated';

export type ArticleSection =
  | 'alternatives'
  | 'compare'
  | 'guides'
  | 'integrations'
  | 'pricing'
  | 'use-cases';

export type Article = {
  section: ArticleSection;
  slug: string;
  path: string;
  /** For the browser tab and search results. */
  title: string;
  /** The page's own heading. */
  heading: string;
  description: string;
  date: string;
  /** The day the facts in it were last checked. */
  checked: string;
  image?: string;
  html: string;
  toc: { id: string; title: string; depth: number }[];
};

const INDEX = 'index';

export const ARTICLE_SECTIONS: Record<ArticleSection, { label: string }> = {
  alternatives: { label: 'Alternatives' },
  compare: { label: 'Compare' },
  guides: { label: 'Guides' },
  integrations: { label: 'Integrations' },
  pricing: { label: 'Pricing' },
  'use-cases': { label: 'Use cases' },
};

const isSection = (name: string): name is ArticleSection => name in ARTICLE_SECTIONS;

const articles: Article[] = Object.entries(contentFiles).flatMap(([file, entry]) => {
  const [, , section, name] = file.split('/');
  if (!isSection(section)) return [];

  const data = entry.data as Omit<Article, 'section' | 'slug' | 'path' | 'html' | 'toc'>;
  const slug = name.replace(/\.md$/, '');
  const path = slug === INDEX ? `/${section}` : `/${section}/${slug}`;

  return [{ ...data, section, slug, path, html: entry.html, toc: entry.toc }];
});

/** The pages of a section, without the one that introduces it. */
export const articlesIn = (section: ArticleSection) =>
  articles.filter((article) => article.section === section && article.slug !== INDEX);

export const findArticle = (section: ArticleSection, slug: string = INDEX) =>
  articles.find((article) => article.section === section && article.slug === slug);

export const allArticles = articles;

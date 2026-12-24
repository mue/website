import type { Metadata } from 'next';

import { ArticleList } from '@/app/(content)/_components/ArticlePage';

import { articlesIn } from '@/app/lib/articles';
import { OG_DEFAULTS } from '@/app/lib/constants/site';

const TITLE = 'Guides to your new tab page';
const DESCRIPTION =
  'Short, practical guides to the new tab page in Chrome, Edge, Firefox and other browsers: how to change it, and how to add a clock, a to-do list or your own photos.';

export const metadata: Metadata = {
  title: `${TITLE} | Mue`,
  description: DESCRIPTION,
  alternates: { canonical: '/guides' },
  openGraph: { ...OG_DEFAULTS, title: TITLE, description: DESCRIPTION, url: '/guides' },
};

export default function GuidesPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 pt-16 pb-24 sm:pt-24 sm:pb-32 lg:px-12">
      <header className="max-w-3xl">
        <h1 className="font-display text-[2.5rem] text-balance sm:text-6xl">
          Make more of your new tab
        </h1>
        <p className="mt-5 text-lg text-pretty text-muted-foreground">{DESCRIPTION}</p>
      </header>

      <div className="mt-10">
        <ArticleList articles={articlesIn('guides')} />
      </div>
    </div>
  );
}

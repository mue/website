import { ARTICLE_SECTIONS, type ArticleSection } from '@/app/lib/articles';
import { COVER_PHOTOS } from '@/app/lib/cover-photos';
import { ogCard } from '@/app/lib/og/card';
import { localImage } from '@/app/lib/og/local';

export async function articleCard(section: ArticleSection, title: string, path: string) {
  const photo = COVER_PHOTOS[section === 'compare' ? 3 : 0];
  const artwork = await localImage(photo.src);

  return ogCard({
    label: ARTICLE_SECTIONS[section].label,
    title,
    path: path.length > 24 ? `/${section}` : path,
    image: artwork && { ...artwork, photographer: photo.photographer },
  });
}

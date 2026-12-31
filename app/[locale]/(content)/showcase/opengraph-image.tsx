import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from '@/app/lib/og/card';
import { localImage } from '@/app/lib/og/local';
import { showcaseItems } from '@/app/lib/showcase';
import { inEnglish } from '@/app/lib/i18n/static-params';

export const alt = 'Mue community setups and photography';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const generateStaticParams = inEnglish();

export default async function Image() {
  const [latest] = [...showcaseItems].sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return ogCard({
    label: 'Showcase',
    title: 'Community showcase',
    description: latest && `Setup by ${latest.author}`,
    path: '/showcase',
    image: latest && (await localImage(latest.imageUrl)),
  });
}

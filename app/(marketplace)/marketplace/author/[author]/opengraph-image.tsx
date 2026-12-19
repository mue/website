import { slugifyAuthor } from '@/app/lib/marketplace';
import { getMarketplaceItems } from '@/app/server/api/marketplace';
import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from '@/app/lib/og/card';
import { groupPreview } from '@/app/lib/og/marketplace';

export const alt = 'A Mue marketplace author';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image({ params }: { params: Promise<{ author: string }> }) {
  const { author } = await params;
  const items = (await getMarketplaceItems()).filter(
    (item) => item.author && slugifyAuthor(item.author) === author.toLowerCase(),
  );
  const count = items.length;

  return ogCard({
    label: 'Marketplace · Author',
    title: items[0]?.author ?? author,
    description: `${count} ${count === 1 ? 'item' : 'items'}`,
    path: '/marketplace',
    ...(await groupPreview(items)),
  });
}

import { getMarketplaceCollection } from '@/app/server/api/marketplace';
import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from '@/app/lib/og/card';
import { groupPreview } from '@/app/lib/og/marketplace';

export const alt = 'A Mue marketplace collection';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image({ params }: { params: Promise<{ collection: string }> }) {
  const { collection } = await params;
  const data = await getMarketplaceCollection(collection);
  const count = data.items?.length ?? 0;

  return ogCard({
    label: 'Marketplace · Collection',
    title: data.display_name,
    description: `${count} ${count === 1 ? 'item' : 'items'}`,
    path: '/marketplace',
    ...(await groupPreview(data.items ?? [], data.img)),
  });
}

import { getMarketplaceTypeNoun } from '@/app/lib/marketplace';
import { getMarketplaceItem } from '@/app/server/api/marketplace';
import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from '@/app/lib/og/card';
import { itemPreview } from '@/app/lib/og/marketplace';

export const alt = 'A Mue marketplace item';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image({
  params,
}: {
  params: Promise<{ category: string; id: string }>;
}) {
  const { category, id } = await params;
  const item = await getMarketplaceItem(category as 'packs' | 'presets', id);

  return ogCard({
    label: item.type ? `Marketplace · ${getMarketplaceTypeNoun(item.type)}` : 'Marketplace',
    title: item.display_name,
    description: item.author ? `By ${item.author}` : undefined,
    path: '/marketplace',
    ...(await itemPreview(item)),
  });
}

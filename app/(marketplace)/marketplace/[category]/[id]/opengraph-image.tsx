import { getMarketplaceItem, getMarketplaceTypeNoun } from '@/app/lib/marketplace';
import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from '@/app/lib/og/card';
import { itemPreview } from '@/app/lib/og/marketplace';
import { setupFrame } from '@/app/lib/og/setup';

export const alt = 'A Mue marketplace item';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image({
  params,
}: {
  params: Promise<{ category: string; id: string }>;
}) {
  const { id } = await params;
  const item = await getMarketplaceItem(id);
  const setup = item.setup ?? (item.items && { v: 1, widgets: item.items });

  return ogCard({
    label: item.type ? `Marketplace · ${getMarketplaceTypeNoun(item.type)}` : 'Marketplace',
    title: item.display_name,
    description: item.author ? `By ${item.author}` : undefined,
    path: '/marketplace',
    ...(setup ? await setupFrame(setup) : await itemPreview(item)),
  });
}

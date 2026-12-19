import { getMarketplaceCollections } from '@/app/lib/marketplace';
import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from '@/app/lib/og/card';
import { groupPreview } from '@/app/lib/og/marketplace';

// Match the live catalogue so a transient image failure isn't baked into the deployment.
export const dynamic = 'force-dynamic';
export const alt = 'Mue marketplace collections';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const collections = await getMarketplaceCollections().catch(() => []);
  const cover = collections.find((collection) =>
    collection.img?.startsWith('https://images.unsplash.com/'),
  );
  return ogCard({
    ...(await groupPreview([], cover?.img ?? collections[0]?.img)),
    label: 'Marketplace',
    title: 'Collections',
    description: 'Curated sets of packs and presets for Mue.',
    path: '/marketplace/collections',
  });
}

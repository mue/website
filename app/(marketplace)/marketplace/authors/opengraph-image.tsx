import { getMarketplaceItems } from '@/app/lib/marketplace';
import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from '@/app/lib/og/card';
import { groupPreview } from '@/app/lib/og/marketplace';

// Match the live catalogue so a transient image failure isn't baked into the deployment.
export const dynamic = 'force-dynamic';
export const alt = 'Mue marketplace authors';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const items = await getMarketplaceItems().catch(() => []);
  return ogCard({
    ...(await groupPreview(items.filter((item) => item.author))),
    label: 'Marketplace',
    title: 'Authors',
    description: 'The people making packs and presets for Mue.',
    path: '/marketplace/authors',
  });
}

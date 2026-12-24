import { notFound } from 'next/navigation';

import { getMarketplaceItems, isMarketplaceKind, MARKETPLACE_KINDS } from '@/app/lib/marketplace';
import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from '@/app/lib/og/card';
import { groupPreview } from '@/app/lib/og/marketplace';

export const dynamic = 'force-dynamic';
export const alt = 'The Mue marketplace';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  if (!isMarketplaceKind(category)) notFound();

  const { type, title } = MARKETPLACE_KINDS[category];
  const items = await getMarketplaceItems().catch(() => []);

  return ogCard({
    ...(await groupPreview(items.filter((item) => item.type === type))),
    label: 'Marketplace',
    title,
    path: '/marketplace',
  });
}

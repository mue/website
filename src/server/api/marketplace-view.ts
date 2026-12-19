'use server';

export async function trackMarketplaceView({ data }: { data: { itemId: string } }) {
  // server actions take input straight from the client, so check it at runtime
  const itemId = data?.itemId;
  if (typeof itemId !== 'string') throw new Error('Invalid itemId');

  const res = await fetch(`https://api.muetab.com/v2/marketplace/item/${itemId}/view`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
  });
  if (!res.ok) throw new Error('Failed to track view');
  return res.json() as Promise<{ views?: number; downloads?: number }>;
}

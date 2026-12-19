import 'server-only';
import { getCloudflareContext } from '@opennextjs/cloudflare';

import { fetchCoverPhoto } from '@/lib/mue-api';

export type Visitor = { city: string; lat: string; lon: string };

/** Cover photo plus the visitor's approximate location from Cloudflare's request.cf. */
export async function getHomeCover() {
  const { cf } = await getCloudflareContext({ async: true });
  const visitor: Visitor | null =
    cf?.latitude && cf.longitude
      ? { city: cf.city ?? '', lat: String(cf.latitude), lon: String(cf.longitude) }
      : null;
  return { photo: await fetchCoverPhoto(), visitor };
}

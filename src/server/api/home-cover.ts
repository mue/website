import { createServerFn } from '@tanstack/react-start';
import { getRequest } from '@tanstack/react-start/server';

import { fetchCoverPhoto } from '@/lib/mue-api';

export type Visitor = { city: string; lat: string; lon: string };

type CfRequest = Request & { cf?: { city?: string; latitude?: string; longitude?: string } };

/** Cover photo plus the visitor's approximate location from Cloudflare's request.cf. */
export const getHomeCover = createServerFn({ method: 'GET' }).handler(async () => {
  const cf = (getRequest() as CfRequest).cf;
  const visitor: Visitor | null =
    cf?.latitude && cf.longitude
      ? { city: cf.city ?? '', lat: cf.latitude, lon: cf.longitude }
      : null;
  return { photo: await fetchCoverPhoto(), visitor };
});

import type { Metadata } from 'next';

import { SharePage } from '@/app/(site)/share/SharePage';
import { RequiresJs } from '@/app/components/RequiresJs';
import { OG_DEFAULTS, SITE_URL } from '@/app/lib/constants/site';
import { getMarketplaceItems } from '@/app/lib/marketplace';

const TITLE = 'A Mue setup, shared with you';
const DESCRIPTION = 'See what’s in it, then add it to your new tab.';

// the code after the # never gets here, so there is nothing to keep out of a log
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Shared setup | Mue',
  description: DESCRIPTION,
  alternates: { canonical: '/share' },
  robots: { index: false, follow: false },
  openGraph: { ...OG_DEFAULTS, title: TITLE, description: DESCRIPTION, url: `${SITE_URL}/share` },
};

/** Every name is sent with the page, so looking one up never says what is in a link. */
const loadNames = async () => {
  const items = await getMarketplaceItems().catch(() => []);
  return Object.fromEntries(items.map((item) => [item.id, item.display_name]));
};

export default async function Page() {
  return (
    <RequiresJs message="Share links open in your browser, so this page needs JavaScript. Turn it on and reload the page.">
      <SharePage names={await loadNames()} />
    </RequiresJs>
  );
}

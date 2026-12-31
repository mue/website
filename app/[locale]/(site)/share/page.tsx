import type { Metadata } from 'next';

import { SharePage } from '@/app/[locale]/(site)/share/SharePage';
import { RequiresJs } from '@/app/components/RequiresJs';
import { OG_DEFAULTS, SITE_URL, TWITTER_DEFAULTS } from '@/app/lib/constants/site';
import { getMarketplaceItems } from '@/app/lib/marketplace';
import { OG_CONTENT_TYPE, OG_SIZE } from '@/app/lib/og/card';
import { readShared } from '@/app/lib/shared-setup';
import { localizedMetadata } from '@/app/lib/i18n/metadata';
import { getI18n } from '@/app/lib/i18n/server';

export const dynamic = 'force-dynamic';

type Search = Record<string, string | string[] | undefined>;
type PageProps = { searchParams: Promise<Search> };

const CODE = /^\d[\w-]+$/;

const pictureIn = (search: Search) => {
  return search.see ?? Object.keys(search).find((key) => search[key] === '' && CODE.test(key));
};

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const see = pictureIn(await searchParams);

  return localizedMetadata('/share', (t) => {
    const shared = readShared(see, t);
    const title = shared?.title ?? t('share.meta.fallback_title');
    const description = shared?.description ?? t('share.meta.fallback_description');

    const image = {
      url: `${SITE_URL}/share/card${shared ? `?see=${shared.code}` : '/plain'}`,
      ...OG_SIZE,
      type: OG_CONTENT_TYPE,
      alt: title,
    };

    return {
      title: t('share.meta.page', { title: shared ? title : t('share.meta.title') }),
      description,
      robots: { index: false, follow: false },
      openGraph: { ...OG_DEFAULTS, title, description, url: `${SITE_URL}/share`, images: [image] },
      twitter: { ...TWITTER_DEFAULTS, images: [image] },
    };
  });
}

const loadPacks = async () => {
  const items = await getMarketplaceItems().catch(() => []);

  return {
    names: Object.fromEntries(items.map((item) => [item.id, item.display_name])),
    icons: Object.fromEntries(items.flatMap(({ id, icon }) => (icon ? [[id, icon]] : []))),
  };
};

export default async function Page() {
  const { t } = await getI18n();

  return (
    <RequiresJs message={t('share.requires_js')}>
      <SharePage {...await loadPacks()} />
    </RequiresJs>
  );
}

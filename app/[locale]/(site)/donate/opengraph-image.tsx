import { BitcoinIcon, EthereumIcon, GitHubSponsorsIcon } from '@/app/components/BrandIcons';
import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from '@/app/lib/og/card';
import { IconStack } from '@/app/lib/og/illustrations';
import { inEnglish } from '@/app/lib/i18n/static-params';

export const alt = 'Donate to Mue';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const generateStaticParams = inEnglish();

export default function Image() {
  return ogCard({
    label: 'Donate',
    title: 'Help keep Mue free',
    description: 'GitHub Sponsors and crypto',
    illustration: (
      <IconStack
        icons={[
          <BitcoinIcon key="bitcoin" width={78} height={78} fill="#f7931a" />,
          <GitHubSponsorsIcon key="sponsors" width={88} height={88} fill="#ea4aaa" />,
          <EthereumIcon key="ethereum" width={74} height={74} fill="#161619" />,
        ]}
      />
    ),
    path: '/donate',
  });
}

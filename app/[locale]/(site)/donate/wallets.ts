import type { BrandIcon } from '@/app/components/BrandIcons';
import { BitcoinIcon, EthereumIcon } from '@/app/components/BrandIcons';

export const SPONSORS_URL = 'https://github.com/sponsors/mue';

export type Wallet = {
  coin: string;
  ticker: string;
  address: string;
  icon: BrandIcon;
  /** Leave unset for marks that need to follow the text colour. */
  colour?: string;
};

// Addresses starting with TODO are placeholders. They show in development so the
// page can be designed, and are left out of production builds.
const PLACEHOLDER = 'TODO';

const allWallets: Wallet[] = [
  {
    coin: 'Bitcoin',
    ticker: 'BTC',
    address: 'bc1qvax0lmgfdqjgcuu5yc2jwyanekztmtp5d5u0qa',
    icon: BitcoinIcon,
    colour: '#F7931A',
  },
  {
    coin: 'Ethereum',
    ticker: 'ETH',
    address: '0xf050d6F7fdC82D845a628e364158cf590d236B60',
    icon: EthereumIcon,
  },
];

export const isPlaceholder = (wallet: Wallet) => wallet.address.startsWith(PLACEHOLDER);

export const wallets =
  process.env.NODE_ENV === 'production'
    ? allWallets.filter((wallet) => !isPlaceholder(wallet))
    : allWallets;

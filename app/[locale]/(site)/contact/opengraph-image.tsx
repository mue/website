import { DiscordIcon, GitHubIcon, XIcon } from '@/app/components/BrandIcons';
import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from '@/app/lib/og/card';
import { IconStack } from '@/app/lib/og/illustrations';
import { inEnglish } from '@/app/lib/i18n/static-params';

export const alt = 'Contact Mue';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const generateStaticParams = inEnglish();

export default function Image() {
  return ogCard({
    label: 'Contact',
    title: 'Get in touch',
    description: 'hello@muetab.com',
    illustration: (
      <IconStack
        icons={[
          <GitHubIcon key="github" width={78} height={78} fill="#161619" />,
          <DiscordIcon key="discord" width={88} height={88} fill="#5865f2" />,
          <XIcon key="x" width={68} height={68} fill="#161619" />,
        ]}
      />
    ),
    path: '/contact',
  });
}

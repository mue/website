import Logo from '@/app/components/Logo';
import { OG_CONTENT_TYPE, OG_SIZE, ogCard } from '@/app/lib/og/card';
import { circleColors, markColors } from './palette';
import { inEnglish } from '@/app/lib/i18n/static-params';

export const alt = 'Mue logo and brand colours';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const generateStaticParams = inEnglish();

export default function Image() {
  return ogCard({
    label: 'Branding',
    title: 'Mue brand assets',
    description: 'Logos, colours and usage guidelines.',
    path: '/branding',
    illustration: (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          background: 'white',
          borderRadius: 28,
          padding: '38px 36px 28px',
          marginRight: 40,
          transform: 'rotate(6deg)',
          boxShadow: '0 20px 46px rgba(75,0,0,0.26)',
        }}
      >
        <Logo width={196} height={196} />
        <div style={{ display: 'flex', gap: 10, marginTop: 36 }}>
          {[...circleColors, ...markColors].map(({ hex }) => (
            <div
              key={hex}
              style={{ width: 55, height: 55, borderRadius: 12, backgroundColor: hex }}
            />
          ))}
        </div>
      </div>
    ),
  });
}

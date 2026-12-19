import { ChromeIcon, EdgeIcon, FirefoxIcon, NaverIcon } from '@/app/components/BrandIcons';

const browsers = [
  { name: 'Chrome', Icon: ChromeIcon },
  { name: 'Edge', Icon: EdgeIcon },
  { name: 'Firefox', Icon: FirefoxIcon },
  { name: 'Whale', Icon: NaverIcon },
];

export function Browsers() {
  return (
    <div style={{ display: 'flex', gap: 24, marginTop: 26 }}>
      {browsers.map(({ name, Icon }) => (
        <div key={name} style={{ display: 'flex', alignItems: 'center', fontSize: 21, gap: 8 }}>
          <Icon width={26} height={26} fill="white" />
          {name}
        </div>
      ))}
    </div>
  );
}

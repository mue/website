/* eslint-disable @next/next/no-img-element -- Satori renders raw images. */
import { ImageResponse } from 'next/og';
import { BRAND_GRADIENT, OG_CONTENT_TYPE, OG_SIZE, Wordmark } from '@/app/lib/og/card';
import { Browsers } from '@/app/lib/og/browsers';
import { OG_FONTS } from '@/app/lib/og/fonts';
import { localImage } from '@/app/lib/og/local';
import { showcaseItems } from '@/app/lib/showcase';

export const alt = 'Mue new tabs by Vincente, Alex and David from the community showcase';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

// Back to front, with the clocks visible between the overlapping edges.
const tabs = [
  { id: '4', left: 700, top: 388, angle: -10 },
  { id: '2', left: 612, top: 150, angle: -4 },
  { id: '6', left: 694, top: -91, angle: 10 },
];

export default async function Image() {
  const loaded = await Promise.all(
    tabs.map(async (tab) => {
      const setup = showcaseItems.find((item) => item.id === tab.id);
      if (!setup) throw new Error(`Missing homepage showcase setup ${tab.id}`);
      const image = await localImage(setup.imageUrl);
      return image && { ...tab, ...image };
    }),
  );
  const screens = loaded.filter((screen) => screen !== undefined);
  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        backgroundImage: BRAND_GRADIENT,
        color: 'white',
        fontFamily: 'Lexend Deca',
        padding: '56px 60px 82px',
      }}
    >
      <Wordmark />
      <div style={{ display: 'flex', flexDirection: 'column', marginTop: 'auto', width: 525 }}>
        <div
          style={{ width: 460, fontSize: 68, fontWeight: 700, letterSpacing: -3, lineHeight: 1.07 }}
        >
          Stop staring at blank tabs.
        </div>
        <div style={{ fontSize: 25, marginTop: 20 }}>Modifiable. User-centric. Experience.</div>
        <Browsers />
      </div>
      {/* Position via transforms so the renderer clips the tab only after rotation. */}
      {screens.map(({ id, left, top, angle, src }) => (
        <div
          key={id}
          style={{
            display: 'flex',
            position: 'absolute',
            left: 0,
            top: 0,
            width: 628,
            height: 330,
            transform: `translate(${left}px, ${top}px) rotate(${angle}deg)`,
            borderRadius: 18,
            overflow: 'hidden',
            boxShadow: '0 16px 44px rgba(51, 7, 16, 0.46)',
          }}
        >
          <img src={src} width={628} height={330} style={{ objectFit: 'cover' }} />
        </div>
      ))}{' '}
    </div>,
    { ...OG_SIZE, fonts: OG_FONTS },
  );
}

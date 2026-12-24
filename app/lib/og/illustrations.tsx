import type { ReactNode } from 'react';

// ImageResponse cannot render client components. Keep the line art as plain SVG.
const paths = {
  document: 'M6 2h8l5 5v15H5V2h1 M14 2v6h5 M9 12h6 M9 16h6',
  folder: 'M2 5a1 1 0 0 1 1-1h6l3 3h9a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1Z',
  privacy: 'M12 2 3.5 5.5V11Q4 18 12 22Q20 18 20.5 11V5.5Z M8.5 11.5l2.4 2.4 4.8-5',
  copyright: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M15 8.5a4.5 4.5 0 1 0 0 7',
  license:
    'M12 3v17 M4 6h16 M7 21h10 M5 6l-4 9a5 5 0 0 0 8 0L5 6 M19 6l-4 9a5 5 0 0 0 8 0L19 6 M1 15h8 M15 15h8',
  feedback:
    'M3 6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H9l-6 3Z M12 15l-3.5-3.5C6 9 9 5.5 12 8.5 15 5.5 18 9 15.5 11.5Z',
  photos:
    'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2 M3 18l5-5 3 3 5-6 5 5 M10 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',
  quotes: 'M3 5h7v8q0 5-6 7v-3q3-1 3-5H3Z M14 5h7v8q0 5-6 7v-3q3-1 3-5h-4Z',
  presets:
    'M2 6h4m4 0h12 M2 18h12m4 0h4 M10 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0 M18 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
};

type SymbolName = keyof typeof paths;

export function Outline({
  name,
  size = 72,
  color = '#211c1b',
}: {
  name: SymbolName;
  size?: number;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke={color}
      strokeWidth={size > 100 ? 1.2 : 1.7}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}

export function Emblem({ name }: { name: SymbolName }) {
  return (
    <div
      style={{
        display: 'flex',
        width: 430,
        justifyContent: 'center',
        opacity: 0.72,
        transform: 'rotate(9deg)',
      }}
    >
      <Outline name={name} size={290} color="white" />
    </div>
  );
}

export function IconStack({ icons }: { icons: [ReactNode, ReactNode, ReactNode] }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', width: 460 }}>
      {icons.map((icon, i) => (
        <div
          key={i}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 164,
            height: 164,
            marginLeft: i === 0 ? 0 : -24,
            marginBottom: i === 1 ? 64 : 0,
            background: 'white',
            borderRadius: 38,
            boxShadow: '0 12px 32px rgba(75,0,0,0.22)',
            transform: `rotate(${(i - 1) * 12}deg)`,
          }}
        >
          {icon}
        </div>
      ))}
    </div>
  );
}

const bar = (width: number, height: number, opacity = 1) => (
  <div style={{ width, height, borderRadius: height / 2, backgroundColor: 'white', opacity }} />
);

/** A new tab in outline, with a clock, a greeting and two cards. */
export function PageDrawing() {
  const card = {
    display: 'flex',
    flexDirection: 'column' as const,
    justifyContent: 'center',
    gap: 10,
    width: 118,
    height: 88,
    padding: 16,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.92)',
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 20,
        width: 500,
        height: 320,
        marginRight: 10,
        borderRadius: 30,
        border: '3px solid rgba(255,255,255,0.85)',
        backgroundColor: 'rgba(20,17,15,0.42)',
        boxShadow: '0 24px 60px rgba(75,0,0,0.28)',
        transform: 'rotate(3deg)',
      }}
    >
      {bar(170, 18, 0.75)}
      {bar(240, 56)}
      <div style={{ display: 'flex', gap: 18, marginTop: 10 }}>
        {[72, 54, 64].map((width) => (
          <div key={width} style={card}>
            <div style={{ width: 40, height: 9, borderRadius: 5, backgroundColor: '#ee4a23' }} />
            <div style={{ width, height: 18, borderRadius: 9, backgroundColor: '#211c1b' }} />
          </div>
        ))}
      </div>
    </div>
  );
}

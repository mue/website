import { uiTokens } from '@/app/lib/design-tokens.generated';

import type { TokenName } from './tokens';

const sizes: Array<{ token: TokenName; weight: number; sample: string }> = [
  { token: 'text-title', weight: 700, sample: 'Backgrounds' },
  { token: 'text-heading', weight: 600, sample: 'Photo source' },
  { token: 'text-body', weight: 400, sample: 'Choose where new photos come from.' },
  { token: 'text-label', weight: 500, sample: 'Refresh every' },
  { token: 'text-caption', weight: 500, sample: 'Photo by David Ralph' },
];

const weights = [
  { value: 400, name: 'Regular' },
  { value: 500, name: 'Medium' },
  { value: 600, name: 'Semibold' },
  { value: 700, name: 'Bold' },
];

export function TypeSpecimen() {
  return (
    <section
      aria-label="Type samples"
      className="divide-y divide-border overflow-hidden rounded-xl bg-card ring-1 ring-border"
    >
      {sizes.map(({ token, weight, sample }) => (
        <div
          key={token}
          className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
        >
          <p style={{ fontSize: `var(--${token})`, fontWeight: weight }}>{sample}</p>
          <p className="shrink-0 font-mono text-(length:--text-caption) text-muted-foreground">
            --{token} · {uiTokens.light[token]} · {weight}
          </p>
        </div>
      ))}

      <div className="grid grid-cols-2 gap-4 px-5 py-5 sm:grid-cols-4">
        {weights.map(({ value, name }) => (
          <div key={value}>
            <p className="text-4xl leading-none" style={{ fontWeight: value }}>
              Aa
            </p>
            <p className="mt-3 text-(length:--text-caption) text-muted-foreground">
              {name} {value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

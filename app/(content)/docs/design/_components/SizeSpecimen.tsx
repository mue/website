import { Button } from '@mue/ui/button';

import { uiTokens } from '@/app/lib/design-tokens.generated';

import type { TokenName } from './tokens';

const heights = [
  { token: 'size-control-sm', size: 'sm', label: 'Small' },
  { token: 'size-control', size: 'md', label: 'Medium' },
  { token: 'size-control-lg', size: 'lg', label: 'Large' },
] as const;

const corners: Array<{ token: TokenName; label: string }> = [
  { token: 'radius-control', label: 'Controls' },
  { token: 'radius-panel', label: 'Panels' },
];

const shadows: Array<{ token: TokenName; label: string }> = [
  { token: 'shadow-menu', label: 'Menus' },
  { token: 'shadow-dialog', label: 'Dialogs' },
];

const panel = 'rounded-xl bg-card p-5 ring-1 ring-border';

function Label({ name, token, value }: { name: string; token: TokenName; value?: string }) {
  return (
    <div className="text-(length:--text-caption)">
      <p className="font-medium">{name}</p>
      <p className="font-mono text-muted-foreground">--{token}</p>
      {value && <p className="font-mono text-muted-foreground">{value}</p>}
    </div>
  );
}

export function SizeSpecimen() {
  return (
    <section aria-label="Size samples" className="space-y-3">
      <div className={panel}>
        <h2 className="text-(length:--text-heading) font-semibold">Heights</h2>
        <div className="mt-5 flex flex-wrap items-end gap-x-10 gap-y-6">
          {heights.map(({ token, size, label }) => (
            <div key={token} className="flex flex-col items-start gap-3">
              <div className="flex items-stretch gap-2">
                <span
                  aria-hidden
                  className="w-1.5 border-y border-l border-brand-ink"
                  style={{ height: `var(--${token})` }}
                />
                <Button size={size}>{label}</Button>
              </div>
              <Label name={label} token={token} value={uiTokens.light[token]} />
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <div className={panel}>
          <h2 className="text-(length:--text-heading) font-semibold">Corners</h2>
          <div className="mt-5 grid grid-cols-2 gap-5">
            {corners.map(({ token, label }) => (
              <div key={token} className="space-y-3">
                <div
                  aria-hidden
                  className="h-20 border-t border-l border-foreground/60 bg-linear-to-br from-muted to-transparent to-70%"
                  style={{ borderTopLeftRadius: `var(--${token})` }}
                />
                <Label name={label} token={token} value={uiTokens.light[token]} />
              </div>
            ))}
          </div>
        </div>

        <div className={panel}>
          <h2 className="text-(length:--text-heading) font-semibold">Shadows</h2>
          <div className="mt-5 grid grid-cols-2 gap-5">
            {shadows.map(({ token, label }) => (
              <div key={token} className="space-y-3">
                <div className="h-28 pb-10">
                  <div
                    aria-hidden
                    className="h-full rounded-xl bg-popover ring-1 ring-border"
                    style={{ boxShadow: `0 0 0 1px var(--border), var(--${token})` }}
                  />
                </div>
                <Label name={label} token={token} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

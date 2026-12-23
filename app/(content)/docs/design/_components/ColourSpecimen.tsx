import { contrast, themeStyle, type TokenName, type TokenTheme } from './tokens';
import { uiTokens } from '@/app/lib/design-tokens.generated';

const pairs: Array<{ title: string; colours: Array<{ text: TokenName; fill: TokenName }> }> = [
  {
    title: 'Surfaces',
    colours: [
      { fill: 'background', text: 'foreground' },
      { fill: 'card', text: 'card-foreground' },
      { fill: 'popover', text: 'popover-foreground' },
      { fill: 'secondary', text: 'secondary-foreground' },
    ],
  },
  {
    title: 'Quieter text and links',
    colours: [
      { fill: 'background', text: 'muted-foreground' },
      { fill: 'muted', text: 'muted-foreground' },
      { fill: 'background', text: 'brand-ink' },
    ],
  },
  {
    title: 'Actions',
    colours: [
      { fill: 'primary', text: 'primary-foreground' },
      { fill: 'destructive', text: 'destructive-foreground' },
    ],
  },
];

const lines: TokenName[] = ['border', 'input', 'ring'];
const themes: TokenTheme[] = ['light', 'dark'];

const ratio = (theme: TokenTheme, first: TokenName, second: TokenName) =>
  contrast(uiTokens[theme][first], uiTokens[theme][second]);

const caption = 'text-(length:--text-caption)';

function PairSwatch({ text, fill }: { text: TokenName; fill: TokenName }) {
  return (
    <li className="overflow-hidden rounded-xl bg-card ring-1 ring-border">
      <div className="grid grid-cols-2">
        {themes.map((theme) => {
          const value = ratio(theme, text, fill);

          return (
            <div
              key={theme}
              style={{
                ...themeStyle(theme),
                backgroundColor: `var(--${fill})`,
                color: `var(--${text})`,
              }}
              className={`flex flex-col gap-0.5 p-4 ${caption}`}
            >
              <span className="mb-3 text-2xl leading-none font-semibold">Aa</span>
              <span className="font-medium">{theme === 'light' ? 'Light' : 'Dark'}</span>
              <span className="font-mono">{uiTokens[theme][text]}</span>
              <span>on</span>
              <span className="font-mono">{uiTokens[theme][fill]}</span>
              <span className="mt-3 font-semibold tabular">
                {value.toFixed(1)}:1 {value >= 7 ? 'AAA' : value >= 4.5 ? 'AA' : 'below AA'}
              </span>
            </div>
          );
        })}
      </div>
      <p className={`border-t border-border px-4 py-3 font-mono ${caption}`}>
        {text} on {fill}
      </p>
    </li>
  );
}

function LineSwatch({ name }: { name: TokenName }) {
  return (
    <li className="overflow-hidden rounded-xl bg-card ring-1 ring-border">
      <div className="grid grid-cols-2">
        {themes.map((theme) => (
          <div
            key={theme}
            style={themeStyle(theme)}
            className={`flex flex-col gap-0.5 bg-background p-4 text-foreground ${caption}`}
          >
            <span
              className="mb-3 h-8 rounded-sm border-2"
              style={{ borderColor: `var(--${name})` }}
            />
            <span className="font-medium">{theme === 'light' ? 'Light' : 'Dark'}</span>
            <span className="font-mono">{uiTokens[theme][name]}</span>
            <span className="tabular">{ratio(theme, name, 'background').toFixed(1)}:1</span>
          </div>
        ))}
      </div>
      <p className={`border-t border-border px-4 py-3 font-mono ${caption}`}>{name}</p>
    </li>
  );
}

export function ColourSpecimen() {
  return (
    <section aria-label="Colour swatches" className="space-y-8">
      {pairs.map(({ title, colours }) => (
        <div key={title}>
          <h2 className="text-(length:--text-heading) font-semibold">{title}</h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {colours.map((colour) => (
              <PairSwatch key={`${colour.text}-${colour.fill}`} {...colour} />
            ))}
          </ul>
        </div>
      ))}

      <div>
        <h2 className="text-(length:--text-heading) font-semibold">Lines and focus</h2>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2 2xl:grid-cols-3">
          {lines.map((name) => (
            <LineSwatch key={name} name={name} />
          ))}
        </ul>
      </div>
    </section>
  );
}

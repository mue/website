import { inEnglish, type MessageKey, type Translate } from '@/app/lib/i18n/translate';

export const COMPARE_CHECKED = '2026-12-28';

export const COMPARE_HEADING = inEnglish('compare.heading');

type Answers = keyof (typeof import('@/messages/en-GB.json'))['compare']['answers'];

export type Answer =
  | boolean
  | Exclude<Answers, 'momentum_price' | 'rating'>
  | { price: number }
  | { users: number }
  | { score: number; count: number }
  | { month: string };

type CompareGroup = {
  id: 'basics' | 'tab' | 'store';
  rows: { id: string & RowId; answers: [mue: Answer, ...others: Answer[]] }[];
};

type RowId = keyof (typeof import('@/messages/en-GB.json'))['compare']['rows'];

export const PRODUCTS = ['Mue', 'Momentum', 'Bonjourr', 'Tabliss'] as const;

export const COMPARE_GROUPS: CompareGroup[] = [
  {
    id: 'basics',
    rows: [
      { id: 'price', answers: ['free', { price: 39.95 }, 'free', 'free'] },
      { id: 'account', answers: [true, 'not_plus', true, true] },
      { id: 'source', answers: [true, false, true, true] },
    ],
  },
  {
    id: 'tab',
    rows: [
      { id: 'widgets', answers: [true, true, true, true] },
      { id: 'photos', answers: ['videos', 'plus', true, true] },
      { id: 'packs', answers: [true, false, 'unsplash_collections', 'unsplash_searches'] },
      { id: 'notes', answers: [true, 'plus', true, true] },
      { id: 'todo', answers: [true, true, 'inside_notes', true] },
      { id: 'clocks', answers: [true, 'plus', true, true] },
      { id: 'pomodoro', answers: [true, 'plus', true, false] },
      { id: 'sync', answers: [true, 'account', true, true] },
      { id: 'calendar', answers: [false, true, false, false] },
    ],
  },
  {
    id: 'store',
    rows: [
      {
        id: 'users',
        answers: [{ users: 3000 }, { users: 2_000_000 }, { users: 300_000 }, { users: 90_000 }],
      },
      {
        id: 'rating',
        answers: [
          { score: 4.5, count: 25 },
          { score: 4.2, count: 13_700 },
          { score: 4.9, count: 25_200 },
          { score: 4.6, count: 393 },
        ],
      },
      {
        id: 'updated',
        answers: [
          { month: '2026-01' },
          { month: '2026-12' },
          { month: '2026-07' },
          { month: '2022-04' },
        ],
      },
    ],
  },
];

export const BEST_FOR = [
  { id: 'mue', name: 'Mue', href: '/download' },
  { id: 'momentum', name: 'Momentum', href: 'https://momentumdash.com/' },
  { id: 'bonjourr', name: 'Bonjourr', href: 'https://bonjourr.fr/' },
  { id: 'tabliss', name: 'TablissNG', href: 'https://github.com/BookCatKid/TablissNG' },
] as const;

export const COMPARE_SOURCES = [
  { id: 'store', href: 'https://chromewebstore.google.com/' },
  { id: 'momentum', href: 'https://momentumdash.com/plus' },
  { id: 'bonjourr', href: 'https://bonjourr.fr/docs/' },
  { id: 'tabliss', href: 'https://github.com/joelshepherd/tabliss' },
] as const;

export function sayAnswer(answer: Answer, t: Translate = inEnglish): string {
  if (typeof answer === 'boolean') return t(answer ? 'compare.yes' : 'compare.no');

  if (typeof answer === 'string') return t(`compare.answers.${answer}` as MessageKey);

  const number = (value: number, options?: Intl.NumberFormatOptions) =>
    new Intl.NumberFormat(t.locale, options).format(value);

  if ('price' in answer) {
    const price = number(answer.price, {
      style: 'currency',
      currency: 'USD',
      currencyDisplay: 'narrowSymbol',
    });

    return t('compare.answers.momentum_price', { price });
  }

  if ('users' in answer) {
    const long = { notation: 'compact', compactDisplay: 'long' } as const;

    return number(answer.users, answer.users >= 1_000_000 ? long : undefined);
  }

  if ('score' in answer) {
    return t('compare.answers.rating', {
      score: number(answer.score),
      count: number(answer.count),
    });
  }

  return new Date(`${answer.month}-01T00:00:00Z`).toLocaleDateString(t.locale, {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

const asRow = (cells: readonly string[]) => `| ${cells.join(' | ')} |`;

export function compareAsMarkdown() {
  const table = [
    asRow(['', ...PRODUCTS]),
    asRow(['---', ...PRODUCTS.map(() => '---')]),
    ...COMPARE_GROUPS.flatMap(({ rows }) =>
      rows.map(({ id, answers }) =>
        asRow([inEnglish(`compare.rows.${id}`), ...answers.map((answer) => sayAnswer(answer))]),
      ),
    ),
  ];

  const reasons = BEST_FOR.map(
    ({ id, name }) => `- **${name}:** ${inEnglish(`compare.best.${id}`)}`,
  );
  const links = COMPARE_SOURCES.map(
    ({ id, href }) => `- [${inEnglish(`compare.source_names.${id}`)}](${href})`,
  );

  return [
    `# ${inEnglish('compare.meta.title')}`,
    `> ${inEnglish('compare.meta.description')}`,
    `We make Mue. Facts checked on ${COMPARE_CHECKED}. The last group is from the Chrome Web Store.`,
    table.join('\n'),
    `## ${inEnglish('compare.pick')}`,
    reasons.join('\n'),
    '## Sources',
    links.join('\n'),
  ].join('\n\n');
}

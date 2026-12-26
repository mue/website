import { MUE_8_IS_OUT } from '@/app/lib/constants/site';

export const COMPARE_CHECKED = '2026-12-26';

export const COMPARE_TITLE = 'Mue compared with Momentum, Bonjourr and Tabliss';
export const COMPARE_HEADING = 'How Mue compares';
export const COMPARE_DESCRIPTION =
  'Mue next to Momentum, Bonjourr and Tabliss: what each one costs, what it can do and how often it is updated.';

export type Answer = boolean | string;

type CompareGroup = {
  title: string;
  rows: { label: string; answers: [mue: Answer, ...others: Answer[]] }[];
};

function mue8(before: Answer, since?: Answer): Answer {
  if (!MUE_8_IS_OUT) return before;
  if (since === undefined) throw new Error(`compare: "${before}" still needs a fact about Mue 8`);

  return since;
}

export const PRODUCTS = ['Mue', 'Momentum', 'Bonjourr', 'Tabliss'] as const;

export const COMPARE_GROUPS: CompareGroup[] = [
  {
    title: 'The basics',
    rows: [
      { label: 'Price', answers: ['Free', 'Free, or $39.95 a year for Plus', 'Free', 'Free'] },
      { label: 'Works without an account', answers: [true, 'Not for Plus', true, true] },
      { label: 'Open source', answers: [true, false, true, true] },
    ],
  },
  {
    title: 'On your new tab',
    rows: [
      { label: 'Clock, weather, search and links', answers: [true, true, true, true] },
      { label: 'Your own photos', answers: ['Videos too', 'Plus only', true, true] },
      {
        label: 'Packs made by other people',
        answers: [true, false, 'Unsplash collections', 'Unsplash searches'],
      },
      { label: 'Notes', answers: [true, 'Plus only', true, true] },
      { label: 'To-do list', answers: [true, true, 'Inside notes', true] },
      { label: 'World clocks', answers: [mue8('In Mue 8', true), 'Plus only', true, true] },
      { label: 'Pomodoro timer', answers: [mue8('In Mue 8', true), 'Plus only', true, false] },
      {
        label: 'Sync between computers',
        answers: [mue8('In Mue 8', true), 'With an account', true, true],
      },
      { label: 'Calendar', answers: [false, true, false, false] },
      { label: 'Site blocker', answers: [false, 'Plus only', false, false] },
    ],
  },
  {
    title: 'In the Chrome Web Store',
    rows: [
      { label: 'Users', answers: ['3,000', '2 million', '300,000', '100,000'] },
      {
        label: 'Rating',
        answers: ['4.5 from 25', '4.2 from 13,700', '4.9 from 25,100', '4.6 from 393'],
      },
      {
        label: 'Last update',
        answers: [mue8('January 2026'), 'December 2026', 'July 2026', 'April 2022'],
      },
    ],
  },
];

export const BEST_FOR = [
  {
    name: 'Mue',
    reason: 'You want photos and quotes chosen by people, with everything free.',
    href: '/download',
  },
  {
    name: 'Momentum',
    reason: 'You want a site blocker or tasks from other apps, and don’t mind paying.',
    href: 'https://momentumdash.com/',
  },
  {
    name: 'Bonjourr',
    reason: 'You want a calm, minimal page in your own language.',
    href: 'https://bonjourr.fr/',
  },
  {
    name: 'TablissNG',
    reason: 'You like Tabliss, and want a version that is still updated.',
    href: 'https://github.com/BookCatKid/TablissNG',
  },
] as const;

export const ALSO_GOOD = [
  { name: 'Renewed Tab', href: 'https://renewedtab.com/' },
  { name: 'Anori', href: 'https://anori.app/' },
] as const;

export const COMPARE_SOURCES = [
  { name: 'Momentum’s plans', href: 'https://momentumdash.com/plus' },
  { name: 'Bonjourr’s documentation', href: 'https://bonjourr.fr/docs/' },
  { name: 'Tabliss’s code', href: 'https://github.com/joelshepherd/tabliss' },
] as const;

const inWords = (answer: Answer) => {
  if (typeof answer === 'string') return answer;
  return answer ? 'Yes' : 'No';
};

const asRow = (cells: readonly string[]) => `| ${cells.join(' | ')} |`;

export function compareAsMarkdown() {
  const table = [
    asRow(['', ...PRODUCTS]),
    asRow(['---', ...PRODUCTS.map(() => '---')]),
    ...COMPARE_GROUPS.flatMap(({ rows }) =>
      rows.map(({ label, answers }) => asRow([label, ...answers.map(inWords)])),
    ),
  ];

  const reasons = BEST_FOR.map(({ name, reason }) => `- **${name}:** ${reason}`);
  const links = [...ALSO_GOOD, ...COMPARE_SOURCES].map(({ name, href }) => `- [${name}](${href})`);

  return [
    `# ${COMPARE_TITLE}`,
    `> ${COMPARE_DESCRIPTION}`,
    `We make Mue. Facts checked on ${COMPARE_CHECKED}. The last group is from the Chrome Web Store.`,
    table.join('\n'),
    '## Which one suits you',
    reasons.join('\n'),
    '## Others, and where the facts come from',
    links.join('\n'),
  ].join('\n\n');
}

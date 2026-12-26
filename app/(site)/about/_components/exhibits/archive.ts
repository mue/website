import type { ExhibitId } from '../../timeline';

export type Photo = { src: string; location?: string; photographer?: string };

const from2018 = (name: string): Photo => ({ src: `/history/${name}.webp` });

const CHESHIRE = {
  src: '/home/cover/cover-2.webp',
  location: 'Cheshire, UK',
  photographer: 'David Ralph',
};
const DUBLIN = {
  src: '/home/cover/cover-5.webp',
  location: 'Dublin, Ireland',
  photographer: 'David Ralph',
};
const LAKES = {
  src: '/history/town.webp',
  location: 'Lake District, UK',
  photographer: 'David Ralph',
};
const PALMA = {
  src: '/home/cover/cover-4.webp',
  location: 'Palma, Spain',
  photographer: 'Alex Sparkes',
};
const HALL = {
  src: '/home/cover/cover-1.webp',
  location: 'Palma, Spain',
  photographer: 'Alex Sparkes',
};
const KOALA = {
  src: '/home/cover/cover-3.webp',
  location: 'Longleat Safari Park, UK',
  photographer: 'Isaac Saunders',
};
const RIVER = {
  src: '/home/cover/cover-6.webp',
  location: 'Dovedale, UK',
  photographer: 'Isaac Saunders',
};
const PUFFIN = {
  src: '/history/puffin.webp',
  location: 'Lunga, Treshnish Isles',
  photographer: 'Isaac Saunders',
};
const FJORD = {
  src: '/history/fjord.webp',
  location: 'Rogaland, Norway',
  photographer: 'Oded Shapira',
};
const SUNSET = {
  src: '/history/sunset.webp',
  location: 'Easington, UK',
  photographer: 'Alex Sparkes',
};

export const PHOTOS: Record<ExhibitId, (Photo | null)[]> = {
  'velon-times': [{ src: '/history/velon-times.webp' }],
  blobbit: [from2018('stars')],
  first: [from2018('fuji'), from2018('butterfly'), from2018('volcano'), null, from2018('leaves')],
  'version-1': ['lake', 'dunes', 'waterfall', 'stars', 'autumn'].map(from2018),
  'version-2': [DUBLIN, CHESHIRE, LAKES],
  'version-3': [CHESHIRE, LAKES, DUBLIN],
  'version-5': [
    { src: '/history/elephants.webp', photographer: 'Sergi Ferrete' },
    { src: '/history/orangutan.webp', photographer: 'Francesco De Tommaso' },
    { src: '/history/parrot.webp', photographer: 'Marcin Czerniawski' },
    { src: '/history/lion.webp', photographer: 'Pixabay' },
  ],
  'version-7': [HALL, KOALA, RIVER],
  'version-7-5': [PALMA, SUNSET, RIVER, FJORD],
  'mue-8': [PUFFIN, FJORD, SUNSET],
};

export const QUOTES = [
  {
    text: 'All our dreams can come true, if we have the courage to pursue them.',
    author: 'Walt Disney',
  },
  { text: 'It does not matter how slowly you go as long as you do not stop.', author: 'Confucius' },
  {
    text: 'Time goes on. So whatever you’re going to do, do it. Do it now. Don’t wait.',
    author: 'Robert De Niro',
  },
  { text: 'Everything you’ve ever wanted is on the other side of fear.', author: 'George Addair' },
];

export const LANGUAGES = [
  { lang: 'en', greetings: ['Good Morning', 'Good Afternoon', 'Good Evening'] },
  { lang: 'ja', greetings: ['おはようございます', 'こんにちは', 'こんばんは'] },
  { lang: 'vi', greetings: ['Chào buổi sáng', 'Chào buổi chiều', 'Chào buổi tối'] },
  { lang: 'ar', greetings: ['صباح الخير', 'مساء الخير', 'مساء الخير'] },
];

export const pick = <T>(items: readonly T[], turn: number) => items[turn % items.length];
export const photoOf = (id: ExhibitId, turn: number) => pick(PHOTOS[id], turn);

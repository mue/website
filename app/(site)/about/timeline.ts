import { MUE_8_IS_OUT } from '@/app/lib/constants/site';

export type Milestone = {
  id: string;
  year: string;
  when: string;
  title: string;
  text: string;
  image: string;
  alt: string;
  tab?: string;
  icon?: 'none' | 'house';
  post?: string;
};

export const timeline: Milestone[] = [
  {
    id: 'velon-times',
    year: '2017',
    when: 'Before it had a name',
    title: 'A page for writers',
    text: 'Velon Times is a small news site. When its writers sign in to the admin page, they get a mountain, the time and a friendly greeting before they get to work.',
    image: '/history/velon-times.webp',
    alt: 'The Velon Times admin page, with the time and “Good Evening, Demo.” over a photo of a mountain',
    tab: 'Velon Times',
    icon: 'none',
  },
  {
    id: 'blobbit',
    year: '2017',
    when: 'April',
    title: 'BlobbIt',
    text: 'Alex Sparkes takes that page out of the admin and turns it into BlobbIt, as a fun experiment. This is its weather: a galaxy, a forecast and a spinner that always takes three seconds.',
    image: '/history/blobbit.webp',
    alt: 'BlobbIt, with a weather forecast over a picture of a galaxy',
    tab: 'BlobbIt',
    icon: 'none',
  },
  {
    id: 'first',
    year: '2018',
    when: '8 August',
    title: 'The first Mue',
    text: 'David Ralph takes BlobbIt, makes it a browser extension and calls it Mue. It has one quote and four photos, but looks for a fifth, so one tab in five is still blank. By October it is in the Firefox store.',
    image: '/history/first.webp',
    alt: 'The first version of Mue, with a large clock and “Good Evening” over Mount Fuji',
    icon: 'house',
  },
  {
    id: 'version-1',
    year: '2019',
    when: 'June',
    title: 'Version 1.0',
    text: 'Thin letters, heavy shadows and a clock that counts the seconds. Mue gets the logo it still has, and its first website.',
    image: '/history/version-1.webp',
    alt: 'Mue 1.0, with the time to the second over a photo of a mountain lake',
  },
  {
    id: 'version-2',
    year: '2019',
    when: 'September',
    title: 'Everything, rewritten',
    text: 'Version 2.0 is built again from nothing in React. The search box and the rounded font arrive, and the photos start to come from the people who make it.',
    image: '/history/version-2.webp',
    alt: 'Mue 2.0, with a search box, clock and quote over a view from a castle wall',
  },
  {
    id: 'version-4',
    year: '2020',
    when: 'July and August',
    title: 'Make it yours',
    text: 'Alex comes back, and settings finally arrive in 3.0, along with a launch on Product Hunt. Five weeks later, 4.0 opens the marketplace, so anyone can share photos and quotes.',
    image: '/history/version-4.webp',
    alt: 'Mue in 2020, with buttons for settings in the corner over a photo of a castle',
    post: '/blog/version-4-0',
  },
  {
    id: 'version-5',
    year: '2021',
    when: 'April',
    title: 'The big one',
    text: 'Six months of work go into 5.0: weather, quick links, notes and a whole new settings window. Mue can now do more than look nice.',
    image: '/history/version-5.webp',
    alt: 'Mue 5.0, with quick links and the weather over a view of a town in a valley',
    post: '/blog/version-5-0-the-big-one',
  },
  {
    id: 'version-7',
    year: '2023',
    when: 'September',
    title: 'The look you know',
    text: 'Version 7.0 redraws every widget. Quotes say more about who said them, photos show where they were taken, and there is a to-do list.',
    image: '/history/version-7.webp',
    alt: 'Mue 7.0, with a clock and a quote card over a photo of the marina in Hull',
    post: '/blog/version-7-0',
  },
  {
    id: 'version-7-5',
    year: '2026',
    when: 'January',
    title: 'The comeback',
    text: 'After more than a year without a release, 7.5 arrives with rebuilt code, a new marketplace and 13 more languages.',
    image: '/history/version-7-5.webp',
    alt: 'Mue 7.5, with a clock and a quote over a photo of old houses in Palma',
    post: '/blog/version-7-5',
  },
  {
    id: 'mue-8',
    year: MUE_8_IS_OUT ? 'Now' : 'Next',
    when: MUE_8_IS_OUT ? 'Today' : 'Coming soon',
    title: 'Mue 8',
    text: 'Put widgets anywhere, keep your settings in sync, and add widgets and whole setups made by other people. It has come a long way from one quote.',
    image: '/history/mue-8.webp',
    alt: 'Mue 8, with the clock and links on the left beside a photo of a puffin by Isaac Saunders',
  },
];

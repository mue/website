import { MUE_8_IS_OUT } from '@/app/lib/constants/site';

export type ExhibitId =
  | 'velon-times'
  | 'blobbit'
  | 'first'
  | 'version-1'
  | 'version-2'
  | 'version-3'
  | 'version-5'
  | 'version-7'
  | 'version-7-5'
  | 'mue-8';

export type Milestone = {
  id: ExhibitId;
  year: string;
  when: string;
  title: string;
  text: string;
  hint?: string;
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
    hint: 'This one is a picture. Everything after it works.',
    tab: 'Velon Times',
    icon: 'none',
  },
  {
    id: 'blobbit',
    year: '2017',
    when: 'April',
    title: 'BlobbIt',
    text: 'Alex Sparkes takes that page out of the admin and turns it into BlobbIt, as a fun experiment. This is its weather page, with a spinner that has nothing to wait for. It always takes three seconds.',
    hint: 'Open a new tab to wait three seconds again.',
    tab: 'BlobbIt',
    icon: 'none',
  },
  {
    id: 'first',
    year: '2018',
    when: '8 August',
    title: 'The first Mue',
    text: 'David Ralph takes BlobbIt, makes it a browser extension and calls it Mue. It has one quote and four photos, but looks for a fifth, so one new tab in five is blank.',
    hint: 'Open a few new tabs and find the blank one.',
    icon: 'house',
  },
  {
    id: 'version-1',
    year: '2019',
    when: 'June',
    title: 'Version 1.0',
    text: 'Bigger, bolder and counting every second. There are 25 photos now, a page full of quotes, and the logo Mue still has.',
    hint: 'Open a new tab for another photo from 2019.',
  },
  {
    id: 'version-2',
    year: '2019',
    when: 'September',
    title: 'Everything, rewritten',
    text: 'Version 2.0 is built again from nothing in React. The search box and the rounded font arrive, and the photos start to come from the people who make it.',
  },
  {
    id: 'version-3',
    year: '2020',
    when: 'July',
    title: 'Make it yours',
    text: 'Alex comes back, and settings finally arrive in 3.0, along with a launch on Product Hunt. Five weeks later, 4.0 opens the marketplace.',
    hint: 'The switches work. Turn something off.',
    post: '/blog/version-3-0-settings-release',
  },
  {
    id: 'version-5',
    year: '2021',
    when: 'April',
    title: 'The big one',
    text: 'Six months of work go into 5.0: weather, quick links, notes and a whole new settings window. Mue can now do more than look nice.',
    hint: 'The note is yours to write on.',
    post: '/blog/version-5-0-the-big-one',
  },
  {
    id: 'version-7',
    year: '2023',
    when: 'September',
    title: 'The look you know',
    text: 'Version 7.0 redraws every widget. Quotes say more about who said them, photos show where they were taken, and there is a to-do list.',
    hint: 'Tick something off.',
    post: '/blog/version-7-0',
  },
  {
    id: 'version-7-5',
    year: '2026',
    when: 'January',
    title: 'The comeback',
    text: 'After more than a year without a release, 7.5 arrives with rebuilt code, a new marketplace and 13 more languages, from Japanese to Arabic.',
    hint: 'Open a new tab to be greeted in another language.',
    post: '/blog/version-7-5',
  },
  {
    id: 'mue-8',
    year: MUE_8_IS_OUT ? 'Now' : 'Next',
    when: MUE_8_IS_OUT ? 'Today' : 'Coming soon',
    title: 'Mue 8',
    text: 'Put widgets anywhere, keep your settings in sync, and add widgets and whole setups made by other people. It has come a long way from one quote.',
    hint: 'Drag the clock, the links or the quote anywhere.',
  },
];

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
    text: 'Velon Times was a small tech news site. To motivate writers, a page was created for them with backgrounds and a friendly greeting.',
    tab: 'Velon Times',
    icon: 'none',
  },
  {
    id: 'blobbit',
    year: '2017',
    when: 'April',
    title: 'Blobbit',
    text: 'Lead designer Alex takes that page out of the admin and turns it into Blobbit as a fun experiment.',
    tab: 'BlobbIt',
    icon: 'none',
  },
  {
    id: 'first',
    year: '2018',
    when: '8 August',
    title: 'The first Mue',
    text: 'David takes the experiment, makes it a browser extension and calls it Mue.',
    icon: 'house',
  },
  {
    id: 'version-1',
    year: '2019',
    when: 'June',
    title: 'Version 1.0',
    text: 'Bigger, bolder and counting every second. There more photos and quotes, and the first design of the Mue logo from the community.',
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
    text: 'Alex returns as designer, with settings finally arriving in 3.0. Along with a launch on Product Hunt, five weeks after 3.0 brings the marketplace for the first time.',
    post: '/blog/version-3-0-settings-release',
  },
  {
    id: 'version-5',
    year: '2021',
    when: 'April',
    title: 'The big one',
    text: 'In six months, the team delivers 5.0 with weather, quick links, notes and a whole new settings window. Mue can now do more than look nice.',
    post: '/blog/version-5-0-the-big-one',
  },
  {
    id: 'version-7',
    year: '2023',
    when: 'September',
    title: 'The look you know',
    text: 'Version 7.0 redesigns every widget. Quotes say more about who said them, photos show where they were taken, and there is a to-do list.',
    post: '/blog/version-7-0',
  },
  {
    id: 'version-7-5',
    year: '2026',
    when: 'January',
    title: 'The comeback',
    text: 'After more than a year without a release, 7.5 arrives with cleaned code, a new marketplace and 13 more languages, from Japanese to Arabic.',
    post: '/blog/version-7-5',
  },
  {
    id: 'mue-8',
    year: MUE_8_IS_OUT ? 'Now' : 'Next',
    when: MUE_8_IS_OUT ? 'Today' : 'Coming soon',
    title: 'Mue 8',
    text: 'Put widgets anywhere, keep your settings in sync, and add widgets and whole setups made by other people. It has come a long way from one quote.',
  },
];

import { MUE_8_IS_OUT } from '@/app/lib/constants/site';

type Milestone = {
  year: string;
  title: string;
  text: string;
  image?: { src: string; alt: string };
  post?: string;
};

export const timeline: Milestone[] = [
  {
    year: '2017',
    title: 'A homepage for writers',
    text: 'Mue starts as an admin page for a news site, with photos and quotes to motivate the people writing for it.',
  },
  {
    year: '2018',
    title: 'Out in the open',
    text: 'It becomes a new tab page of its own. The code goes on GitHub in August, for anyone to read and change.',
  },
  {
    year: '2019',
    title: 'Version 1, then a rewrite',
    text: 'Version 1.0 arrives in June. By September everything is rewritten in React for 2.0, which Mue is still built with today.',
  },
  {
    year: '2020',
    title: 'Settings and the marketplace',
    text: 'Version 3.0 finally lets you change things. A month later, 4.0 adds a marketplace for photo and quote packs, and translations.',
    image: {
      src: '/blog/mue-marketplace.webp',
      alt: 'The first Mue marketplace, open over a photo of an ostrich',
    },
    post: '/blog/version-4-0',
  },
  {
    year: '2021',
    title: 'The big one',
    text: 'Six months of work go into 5.0: weather, quick links, notes and a whole new settings window. Version 6.0 follows in November.',
    image: {
      src: '/blog/version-5-0-the-big-one.webp',
      alt: 'The settings window of Mue 5.0 over a photo of a beach',
    },
    post: '/blog/version-5-0-the-big-one',
  },
  {
    year: '2023',
    title: 'The look you know',
    text: 'Version 7.0 redraws every widget, and adds a to-do list and more about who said each quote.',
    image: {
      src: '/blog/version-7-0.webp',
      alt: 'Mue 7.0 with a clock and a quote over a photo of boats in Hull, England',
    },
    post: '/blog/version-7-0',
  },
  {
    year: '2026',
    title: 'The comeback',
    text: 'After a quiet year, 7.5 and 7.6 land in January with rebuilt code, a better marketplace and 13 more languages.',
    image: {
      src: '/blog/version-7-5.webp',
      alt: 'Mue 7.5 in a browser window, over a photo of old houses in Palma, Spain',
    },
    post: '/blog/version-7-5',
  },
  {
    year: MUE_8_IS_OUT ? 'Now' : 'Next',
    title: 'Mue 8',
    text: 'Widgets go anywhere on the page, your settings sync, and the marketplace has widgets and whole setups made by other people.',
  },
];

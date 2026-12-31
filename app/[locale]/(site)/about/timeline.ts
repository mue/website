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
  tab?: string;
  icon?: 'none' | 'house';
  post?: string;
};

export const timeline: Milestone[] = [
  {
    id: 'velon-times',
    year: '2017',
    tab: 'Velon Times',
    icon: 'none',
  },
  {
    id: 'blobbit',
    year: '2017',
    tab: 'BlobbIt',
    icon: 'none',
  },
  {
    id: 'first',
    year: '2018',
    icon: 'house',
  },
  {
    id: 'version-1',
    year: '2019',
  },
  {
    id: 'version-2',
    year: '2019',
  },
  {
    id: 'version-3',
    year: '2020',
    post: '/blog/version-3-0-settings-release',
  },
  {
    id: 'version-5',
    year: '2021',
    post: '/blog/version-5-0-the-big-one',
  },
  {
    id: 'version-7',
    year: '2023',
    post: '/blog/version-7-0',
  },
  {
    id: 'version-7-5',
    year: '2026',
    post: '/blog/version-7-5',
  },
  {
    id: 'mue-8',
    year: '2026',
  },
];

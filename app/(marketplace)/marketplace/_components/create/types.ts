export type AddonType = 'photos' | 'quotes' | 'settings';

export type Photo = {
  id: string;
  photographer: string;
  location: string;
  url: string;
};

export type Quote = {
  id: string;
  quote: string;
  author: string;
};

export type Draft = {
  type: AddonType;
  name: string;
  description: string;
  author: string;
  version: string;
  icon_url: string;
  screenshot_url: string;
  keywords: string[];
  language: string;
  photos: Photo[];
  quotes: Quote[];
  settings: Record<string, unknown> | null;
  personalKeys: string[];
};

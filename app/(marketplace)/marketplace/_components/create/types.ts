export type AddonType = 'photos' | 'quotes' | 'settings';

export type Photo = {
  /** Local only, for keys and reordering; not written to the file. */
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

/** Everything the creator is editing; the pack file is built from it. */
export type Draft = {
  type: AddonType;
  name: string;
  description: string;
  author: string;
  version: string;
  icon_url: string;
  screenshot_url: string;
  keywords: string[];
  /** Quote packs only. */
  language: string;
  photos: Photo[];
  quotes: Quote[];
  /** Presets only: the settings file as loaded, before anything is left out. */
  settings: Record<string, unknown> | null;
  /** Presets only: personal settings the author chose to share. */
  personalKeys: string[];
};

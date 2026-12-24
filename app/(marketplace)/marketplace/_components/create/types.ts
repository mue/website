import type { Setup, SetupWidget } from '@mue/widget-kit/setup';

import type { WidgetSample } from '@/app/lib/marketplace';

export type AddonType = 'widget' | 'settings' | 'photos' | 'quotes';

export type WidgetDraft = {
  icon: string;
  colour: string;
  /** The recipe as it is typed, which may not be finished. */
  recipe: string;
  /** Built-in widgets from a share link, in place of a recipe. */
  items: SetupWidget[] | null;
  /** Saved answers for the preview, and which addresses they belong to. */
  sample: WidgetSample | null;
  sampleFor: string;
};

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
  setup: Setup | null;
  widget: WidgetDraft;
};

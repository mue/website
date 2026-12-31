import type { Setup, SetupWidget } from '@mue/widget-kit/setup';

import type { WidgetSample } from '@/app/lib/marketplace';

export type AddonType = 'widget' | 'settings' | 'photos' | 'quotes';

export type WidgetDraft = {
  icon: string;
  colour: string;
  recipe: string;
  items: SetupWidget[] | null;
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

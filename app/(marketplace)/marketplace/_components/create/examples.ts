import type { CustomItem } from '@mue/widget-kit/item';

import airQuality from '@mue/widget-kit/examples/custom/air-quality.json';
import catFact from '@mue/widget-kit/examples/custom/cat-fact.json';
import cryptoPrice from '@mue/widget-kit/examples/custom/crypto-price.json';
import dogPhoto from '@mue/widget-kit/examples/custom/dog-photo.json';
import exchangeRate from '@mue/widget-kit/examples/custom/exchange-rate.json';
import githubProject from '@mue/widget-kit/examples/custom/github-project.json';
import nextRace from '@mue/widget-kit/examples/custom/next-f1-race.json';
import yearProgress from '@mue/widget-kit/examples/custom/year-progress.json';
import airQualitySample from '@mue/widget-kit/examples/responses/air-quality.json';
import catFactSample from '@mue/widget-kit/examples/responses/cat-fact.json';
import cryptoPriceSample from '@mue/widget-kit/examples/responses/crypto-price.json';
import dogPhotoSample from '@mue/widget-kit/examples/responses/dog-photo.json';
import exchangeRateSample from '@mue/widget-kit/examples/responses/exchange-rate.json';
import githubProjectSample from '@mue/widget-kit/examples/responses/github-project.json';
import nextRaceSample from '@mue/widget-kit/examples/responses/next-f1-race.json';

import type { WidgetSample } from '@/app/lib/marketplace';

export type Example = {
  name: string;
  icon: string;
  recipe: CustomItem['recipe'];
  sample: WidgetSample | null;
};

const example = (item: object, sample: WidgetSample | null = null): Example => {
  const { name, icon, recipe } = item as CustomItem;
  return { name, icon: icon ?? 'sparkles', recipe, sample };
};

/** Finished widgets to start from, simplest first. Each shows something different. */
export const EXAMPLES = [
  example(catFact, catFactSample),
  example(yearProgress),
  example(dogPhoto, dogPhotoSample),
  example(githubProject, githubProjectSample),
  example(airQuality, airQualitySample),
  example(cryptoPrice, cryptoPriceSample),
  example(exchangeRate, exchangeRateSample),
  example(nextRace, nextRaceSample),
];

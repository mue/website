import { readdirSync, readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { checkRecipe, evaluateRecipe, type Recipe } from '@mue/widget-kit/recipe';
import { WidgetView, type WidgetImageProps } from '@mue/widget-kit/view';

const RESPONSES = new URL('../node_modules/@mue/widget-kit/examples/responses/', import.meta.url);
const NOW = Date.parse('2026-12-23T12:00:00Z');

const saved = Object.assign(
  {},
  ...readdirSync(RESPONSES).map(
    (file) => JSON.parse(readFileSync(new URL(file, RESPONSES), 'utf8')).data,
  ),
) as Record<string, unknown>;

/** What the short examples in the guides read, which show one block and no address. */
const DATA = {
  ...saved,
  cat: { fact: 'Cats sleep for most of the day.', length: 31 },
  project: { stargazers_count: 777 },
  day: { selected: [{ text: 'The Pioneer Helmet, an Anglo-Saxon helmet, was put on show.' }] },
  price: { gbp: 36_756.5 },
  dog: { message: 'https://images.dog.ceo/a-dog.jpg' },
  week: { days: [4, 7, 5, 9, 8, 12, 11].map((visits) => ({ visits })) },
  lines: ['Bakerloo', 'Central', 'Circle'].map((name) => ({ name })),
  wind: 55,
  name: 'Mue',
};

const PLACE_HOLDER = ({ alt, className }: WidgetImageProps) =>
  createElement('span', { role: 'img', 'aria-label': alt, className });

function recipeIn(value: Record<string, unknown>): Recipe | null {
  const recipe = value.recipe ?? ('view' in value ? value : { v: 1, view: value });
  if ('key' in value) return null;

  const isBlock = !('recipe' in value) && !('view' in value);
  const known = isBlock
    ? {
        ...(recipe as object),
        images: ['images.dog.ceo'],
        options: NAME_OPTION,
        data: sourcesIn(JSON.stringify(value)),
      }
    : recipe;

  return checkRecipe(known).recipe;
}

const NAME_OPTION = [{ key: 'name', type: 'text', label: 'Name', default: 'Ada' }];

/** A block on its own doesn't say where its data is from, which a recipe has to. */
const sourcesIn = (text: string) =>
  Object.fromEntries(
    [...text.matchAll(/\bdata\.(\w+)/g)].map(([, name]) => [
      name,
      { url: `https://example.com/${name}` },
    ]),
  );

function drawExample(json: string) {
  const value = JSON.parse(json) as Record<string, unknown>;
  const recipe = recipeIn(value);
  if (!recipe) return '';

  const { view } = evaluateRecipe(recipe, {
    now: NOW,
    data: DATA,
    language: 'en-GB',
    timeZone: 'Europe/London',
  });

  if (!view) return '';

  const html = renderToStaticMarkup(createElement(WidgetView, { view, image: PLACE_HOLDER }));
  return `\n<figure class="docs-widget"><figcaption>Shows</figcaption><div>${html}</div></figure>\n`;
}

/** Draws what each JSON example in the widget guides shows, right under it. */
export function addWidgetExamples(markdown: string) {
  return markdown.replace(/^```json\n([\s\S]*?)^```$/gm, (block, json: string) => {
    return `${block}\n${drawExample(json)}`;
  });
}

import { readFileSync, rmSync, writeFileSync } from 'node:fs';

import languages from '../app/lib/i18n/languages.json' with { type: 'json' };

const FOLDER = new URL('../messages-from-mue/', import.meta.url);
const MUE = 'https://raw.githubusercontent.com/mue/mue/main/src/i18n/locales';

function flatten(tree, at = '') {
  return Object.entries(tree).flatMap(([key, value]) =>
    typeof value === 'string' ? [[at + key, value]] : flatten(value, `${at}${key}.`),
  );
}

function nest(entries) {
  const tree = {};

  for (const [path, value] of entries) {
    const parts = path.split('.');
    const last = parts.pop();
    let branch = tree;

    for (const part of parts) branch = branch[part] ??= {};
    branch[last] = value;
  }

  return tree;
}

async function fromMue(locale) {
  const response = await fetch(`${MUE}/${locale}.json`);
  if (response.status === 404) return {};
  if (!response.ok) throw new Error(`${locale}: ${response.status}`);

  return Object.fromEntries(flatten(await response.json()));
}

const ours = flatten(JSON.parse(readFileSync(new URL('en-GB.json', FOLDER), 'utf8')));
const theirs = await fromMue('en-GB');

// A translation is only right for the same English
const shared = ours.filter(([key, english]) => theirs[key] === english).map(([key]) => key);
const unmatched = ours.filter(([key, english]) => theirs[key] !== english).map(([key]) => key);

for (const { value: locale } of languages) {
  if (locale === 'en-GB') continue;

  const translated = await fromMue(locale);
  const found = shared
    .filter((key) => translated[key]?.trim())
    .sort()
    .map((key) => [key, translated[key]]);
  const file = new URL(`${locale}.json`, FOLDER);

  if (found.length === 0) {
    rmSync(file, { force: true });
    continue;
  }

  writeFileSync(file, `${JSON.stringify(nest(found), null, 2)}\n`);
  console.log(`${locale}: ${found.length} of ${ours.length}`);
}

if (unmatched.length > 0) {
  console.log(`\nNot in Mue's en-GB.json with the same English:\n${unmatched.join('\n')}`);
}

/** Words that say what a marketplace is full of, or join other words, so they narrow nothing */
const FILLER = new Set('a addon addons an and by for in of on pack packs the'.split(' '));

const SYNONYMS: Record<string, string> = {
  background: 'photo',
  backgrounds: 'photo',
  picture: 'photo',
  pictures: 'photo',
  preset: 'setup',
  presets: 'setup',
  wallpaper: 'photo',
  wallpapers: 'photo',
};

const TYPE_WORDS: Record<string, string> = {
  photo_packs: 'photo',
  preset_settings: 'setup',
  quote_packs: 'quote',
  widgets: 'widget',
};

export interface Searchable {
  type: string;
  name: string;
  display_name: string;
  author?: string;
  keywords?: string[];
  search_text?: string;
  in_collections: string[];
}

export function words(text: string | undefined) {
  return (text ?? '')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .split(/[^\p{Letter}\p{Number}]+/u)
    .filter(Boolean);
}

/** Edits between two words, counting two swapped letters as one */
function distance(a: string, b: string) {
  let older: number[] = [];
  let previous = Array.from({ length: b.length + 1 }, (_, i) => i);

  for (let i = 1; i <= a.length; i++) {
    const current = [i];

    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      current[j] = Math.min(previous[j] + 1, current[j - 1] + 1, previous[j - 1] + cost);

      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        current[j] = Math.min(current[j], older[j - 2] + 1);
      }
    }

    older = previous;
    previous = current;
  }

  return previous[b.length];
}

function singulars(word: string) {
  if (word.length < 4 || !word.endsWith('s')) return [word];
  return /(ch|sh|ss|x)es$/.test(word) ? [word, word.slice(0, -2)] : [word, word.slice(0, -1)];
}

/**
 * The strictest way of matching a term that finds anything: a whole word or its plural, then the
 * start of a word, the middle of one, and a misspelling of a name or keyword
 */
function matcher(term: string, vocabulary: string[], spellings: Map<string, number>) {
  const accepted = [...singulars(term), SYNONYMS[term]].filter(Boolean);

  const forms = new Set(accepted.flatMap((value) => [value, `${value}s`, `${value}es`]));
  const whole = (word: string) => forms.has(word);
  if (vocabulary.some(whole)) return { matches: whole };

  const starts = (word: string) => accepted.some((value) => word.startsWith(value));
  if (vocabulary.some(starts)) return { matches: starts };

  const contains = (word: string) => term.length >= 3 && word.includes(term);
  if (vocabulary.some(contains)) return { matches: contains };

  const allowed = term.length >= 8 ? 2 : term.length >= 4 ? 1 : 0;
  const near = [...spellings.keys()]
    .map((word) => ({ word, edits: allowed > 0 ? distance(term, word) : Infinity }))
    .filter(({ edits }) => edits <= allowed);

  const fewest = Math.min(...near.map(({ edits }) => edits));
  const closest = near
    .filter(({ edits }) => edits === fewest)
    .map(({ word }) => word)
    .sort((a, b) => spellings.get(b)! - spellings.get(a)!);

  return {
    matches: (word: string) => closest.includes(word),
    corrected: closest[0] as string | undefined,
  };
}

/** Each word of an item with how much a match on it says about the item */
function weigh(item: Searchable, localName: string) {
  const weighted = (found: string[], weight: number) => found.map((word) => ({ word, weight }));

  return {
    named: [
      ...weighted(words(`${item.display_name} ${localName} ${item.name}`), 10),
      ...weighted((item.keywords ?? []).flatMap(words), 8),
      ...weighted(words(item.author), 6),
    ],
    described: [
      ...weighted(words(TYPE_WORDS[item.type]), 4),
      ...weighted(item.in_collections.flatMap(words), 3),
      ...weighted(words(item.search_text), 2),
    ],
  };
}

/**
 * Items that match every word of the query, the best first. Null when the query asks for nothing,
 * and corrected holds how it was understood when a word of it was misspelt
 */
export function search<Item extends Searchable>(
  items: Item[],
  query: string,
  localName: (item: Item) => string = (item) => item.display_name,
) {
  const terms = words(query).filter((term) => !FILLER.has(term));
  if (terms.length === 0) return null;

  const indexed = items.map((item) => ({ item, ...weigh(item, localName(item)) }));

  const vocabulary = [
    ...new Set(
      indexed.flatMap(({ named, described }) => [...named, ...described].map(({ word }) => word)),
    ),
  ];

  // Only names, keywords and authors are corrected to, as a long description is full of near words
  const spellings = new Map<string, number>();
  for (const { word } of indexed.flatMap(({ named }) => named)) {
    spellings.set(word, (spellings.get(word) ?? 0) + 1);
  }

  const matched = terms.map((term) => ({ term, ...matcher(term, vocabulary, spellings) }));

  const found = indexed.flatMap(({ item, named, described }) => {
    let score = 0;

    for (const { matches } of matched) {
      const best = Math.max(
        0,
        ...[...named, ...described].filter(({ word }) => matches(word)).map(({ weight }) => weight),
      );

      if (best === 0) return [];
      score += best;
    }

    return [{ item, score }];
  });

  const misspelt = found.length > 0 && matched.some(({ corrected }) => corrected);

  return {
    items: found.sort((a, b) => b.score - a.score).map(({ item }) => item),
    corrected: misspelt ? matched.map((m) => m.corrected ?? m.term).join(' ') : null,
  };
}

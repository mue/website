const WIDTH = 72;

/** Writes a recipe the way the guides do: short parts stay on one line. */
export function recipeText(value: unknown, depth = 0): string {
  const flat = JSON.stringify(value, null, 1).replace(/\n\s*/g, ' ');
  if (typeof value !== 'object' || value === null) return flat;

  const isNested = Object.values(value).some(
    (entry) => typeof entry === 'object' && entry !== null && !Array.isArray(entry),
  );

  if (depth > 0 && flat.length + depth * 2 <= WIDTH && !(isNested && depth < 2)) {
    return Array.isArray(value) ? flat.replace(/^\[ /, '[').replace(/ \]$/, ']') : flat;
  }

  const pad = '  '.repeat(depth + 1);
  const [open, close] = Array.isArray(value) ? '[]' : '{}';

  const parts = Array.isArray(value)
    ? value.map((entry) => recipeText(entry, depth + 1))
    : Object.entries(value).map(
        ([name, entry]) => `${JSON.stringify(name)}: ${recipeText(entry, depth + 1)}`,
      );

  return `${open}\n${pad}${parts.join(`,\n${pad}`)}\n${'  '.repeat(depth)}${close}`;
}

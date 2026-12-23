type PropValue = string | boolean | undefined | { code: string };

const INDENT = '  ';
const LINE_LENGTH = 72;

const indent = (text: string) =>
  text
    .split('\n')
    .map((line) => (line ? INDENT + line : line))
    .join('\n');

/** Marks a prop value as an expression instead of a string. */
export const code = (expression: string) => ({ code: expression });

/** Writes a JSX element the way oxfmt would, leaving out props that are false or undefined. */
export function element(
  name: string,
  props: Record<string, PropValue> = {},
  children: string | string[] = [],
) {
  const attributes = Object.entries(props).flatMap(([key, value]) => {
    if (value === undefined || value === false) return [];
    if (value === true) return [key];
    return [typeof value === 'string' ? `${key}="${value}"` : `${key}={${value.code}}`];
  });
  const lines = [children].flat().filter(Boolean);

  const oneLineTag = [name, ...attributes].join(' ');
  const wrapTag = oneLineTag.includes('\n') || oneLineTag.length > LINE_LENGTH;
  const tag = wrapTag ? `${name}\n${indent(attributes.join('\n'))}\n` : oneLineTag;

  if (lines.length === 0) return `<${tag}${wrapTag ? '' : ' '}/>`;

  const inline = `<${tag}>${lines[0]}</${name}>`;
  if (!wrapTag && lines.length === 1 && !inline.includes('\n') && inline.length <= LINE_LENGTH) {
    return inline;
  }

  return `<${tag}>\n${indent(lines.join('\n'))}\n</${name}>`;
}

/** Joins imports, state and markup into one snippet. */
export function snippet(...parts: Array<string | string[] | false>) {
  return parts
    .filter((part) => part !== false)
    .map((part) => [part].flat().filter(Boolean).join('\n'))
    .filter(Boolean)
    .join('\n\n');
}

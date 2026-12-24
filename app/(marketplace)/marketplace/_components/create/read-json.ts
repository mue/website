export type JsonMistake = { line: number; message: string };

export type ReadJson = {
  value: unknown;
  mistake?: JsonMistake;
  /** The line each part starts on, by a path such as `view[1].text`. */
  lines: Map<string, number>;
};

const CURLY = /[“”„]/;
const DEEPEST = 60;

class Mistake extends Error {
  constructor(
    readonly at: number,
    message: string,
  ) {
    super(message);
  }
}

/**
 * Reads JSON like JSON.parse, but says what is wrong in plain words and on which line, the same in
 * every browser.
 */
export function readJson(text: string): ReadJson {
  const lines = new Map<string, number>();
  let at = 0;

  const lineAt = (position: number) => text.slice(0, position).split('\n').length;

  const skip = () => {
    while (/\s/.test(text[at] ?? '')) at += 1;
  };

  const fail = (message: string, position = at): never => {
    throw new Mistake(Math.min(position, text.length), message);
  };

  function readString(): string {
    const start = at;
    at += 1;

    while (text[at] !== '"') {
      if (at >= text.length || text[at] === '\n') {
        fail('This text has no closing quote ".', start);
      }

      at += text[at] === '\\' ? 2 : 1;
    }

    at += 1;

    try {
      return JSON.parse(text.slice(start, at)) as string;
    } catch {
      return fail('This text has a \\ that shouldn’t be here. Write \\\\ for a single one.', start);
    }
  }

  function readWord(): unknown {
    const word = /^[^\s,:{}[\]"]+/.exec(text.slice(at, at + 100))?.[0] ?? text[at];

    if (word === 'true' || word === 'false' || word === 'null') {
      at += word.length;
      return JSON.parse(word);
    }

    if (/^-?(0|[1-9]\d*)(\.\d+)?([eE][+-]?\d+)?$/.test(word)) {
      at += word.length;
      return Number(word);
    }

    if (CURLY.test(word) || word.startsWith("'")) {
      return fail('Use straight double quotes, like "this".');
    }

    if (word.startsWith('//') || word.startsWith('/*')) {
      return fail('Notes aren’t allowed in this kind of file.');
    }

    return fail(`Put quotes around this if it is text: "${word}".`);
  }

  function next(close: '}' | ']', opened: number) {
    skip();

    if (text[at] === close) {
      at += 1;
      return false;
    }

    if (text[at] === ',') {
      const comma = at;
      at += 1;
      skip();

      if (text[at] === close) fail('Take out this comma. Nothing comes after it.', comma);
      return true;
    }

    if (at >= text.length) {
      const open = close === '}' ? '{' : '[';
      fail(`This ${open} is never closed. Add a ${close}.`, opened);
    }

    if (text[at] === '}' || text[at] === ']') {
      fail(`This should be a ${close}, to match the one on line ${lineAt(opened)}.`);
    }

    // the mistake is at the end of the line before, where the comma belongs
    const before = text.slice(0, at).trimEnd().length;
    return fail('There is a comma missing at the end of this line.', before);
  }

  function readObject(path: string, depth: number) {
    const opened = at;
    const value: Record<string, unknown> = {};
    at += 1;
    skip();

    if (text[at] === '}') {
      at += 1;
      return value;
    }

    do {
      skip();

      if (text[at] !== '"') {
        if (at >= text.length) fail('This { is never closed. Add a }.', opened);
        fail('A name in straight double quotes should be here, like "text".');
      }

      const start = at;
      const name = readString();
      const inside = path ? `${path}.${name}` : name;
      lines.set(inside, lineAt(start));
      skip();

      if (text[at] !== ':') fail(`There is a : missing after "${name}".`);
      at += 1;

      Object.defineProperty(value, name, {
        value: readValue(inside, depth + 1),
        enumerable: true,
        configurable: true,
        writable: true,
      });
    } while (next('}', opened));

    return value;
  }

  function readList(path: string, depth: number) {
    const opened = at;
    const value: unknown[] = [];
    at += 1;
    skip();

    if (text[at] === ']') {
      at += 1;
      return value;
    }

    do {
      skip();
      const inside = `${path}[${value.length}]`;
      lines.set(inside, lineAt(at));
      value.push(readValue(inside, depth + 1));
    } while (next(']', opened));

    return value;
  }

  function readValue(path: string, depth: number): unknown {
    skip();

    if (depth > DEEPEST) return fail('There are too many brackets inside each other.');
    if (at >= text.length) return fail('Something is missing at the end.');
    if (text[at] === '{') return readObject(path, depth);
    if (text[at] === '[') return readList(path, depth);
    if (text[at] === '"') return readString();
    if (/[,:}\]]/.test(text[at])) return fail(`Something is missing before this ${text[at]}`);

    return readWord();
  }

  try {
    const value = readValue('', 0);
    skip();
    if (at < text.length) fail('This is left over after the last bracket.');

    return { value, lines };
  } catch (error) {
    if (!(error instanceof Mistake)) throw error;
    return { value: undefined, lines, mistake: { line: lineAt(error.at), message: error.message } };
  }
}

/** The line of a part, or of the closest part around it. */
export function lineOf(lines: Map<string, number>, path: string) {
  let known = path;

  while (known && !lines.has(known)) {
    known = known.replace(/(\.[^.[\]]*|\[\d*\]|[^.[\]]+)$/, '');
  }

  return lines.get(known);
}

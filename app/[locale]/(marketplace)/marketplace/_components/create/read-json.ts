import { inEnglish, type Translate } from '@/app/lib/i18n/translate';
export type JsonMistake = { line: number; message: string };

export type ReadJson = {
  value: unknown;
  mistake?: JsonMistake;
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

export function readJson(text: string, t: Translate = inEnglish): ReadJson {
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
        fail(t('create.json.no_closing_quote'), start);
      }

      at += text[at] === '\\' ? 2 : 1;
    }

    at += 1;

    try {
      return JSON.parse(text.slice(start, at)) as string;
    } catch {
      return fail(t('create.json.backslash'), start);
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
      return fail(t('create.json.straight_quotes'));
    }

    if (word.startsWith('//') || word.startsWith('/*')) {
      return fail(t('create.json.notes'));
    }

    return fail(t('create.json.needs_quotes', { word }));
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

      if (text[at] === close) fail(t('create.json.extra_comma'), comma);
      return true;
    }

    if (at >= text.length) {
      const open = close === '}' ? '{' : '[';
      fail(t('create.json.never_closed', { open, close }), opened);
    }

    if (text[at] === '}' || text[at] === ']') {
      fail(t('create.json.mismatch', { close, line: lineAt(opened) }));
    }

    const before = text.slice(0, at).trimEnd().length;
    return fail(t('create.json.missing_comma'), before);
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
        if (at >= text.length)
          fail(t('create.json.never_closed', { open: '{', close: '}' }), opened);
        fail(t('create.json.name_expected'));
      }

      const start = at;
      const name = readString();
      const inside = path ? `${path}.${name}` : name;

      lines.set(inside, lineAt(start));
      skip();

      if (text[at] !== ':') fail(t('create.json.missing_colon', { name }));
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

    if (depth > DEEPEST) return fail(t('create.json.too_deep'));
    if (at >= text.length) return fail(t('create.json.missing_end'));
    if (text[at] === '{') return readObject(path, depth);
    if (text[at] === '[') return readList(path, depth);
    if (text[at] === '"') return readString();
    if (/[,:}\]]/.test(text[at]))
      return fail(t('create.json.missing_before', { character: text[at]! }));

    return readWord();
  }

  try {
    const value = readValue('', 0);
    skip();
    if (at < text.length) fail(t('create.json.left_over'));

    return { value, lines };
  } catch (error) {
    if (!(error instanceof Mistake)) throw error;
    return { value: undefined, lines, mistake: { line: lineAt(error.at), message: error.message } };
  }
}

export function lineOf(lines: Map<string, number>, path: string) {
  let known = path;

  while (known && !lines.has(known)) {
    known = known.replace(/(\.[^.[\]]*|\[\d*\]|[^.[\]]+)$/, '');
  }

  return lines.get(known);
}

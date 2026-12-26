const INLINE = /\{\{((?:(?!\}\}|=>).)*?) ?=> ?((?:(?!\}\}|=>).)*)\}\}/g;
const BLOCK = /<!-- (before|since) mue 8 -->\n+([\s\S]*?)<!-- end -->\n*/g;
const LEFTOVER = /\{\{.*=>.*|<!-- (?:before|since|end)\b.*/;

const LIST_GAP = /^(- .*)\n{2,}(?=- )/gm;

function choose(raw, out) {
  const blocks = raw.replace(BLOCK, (_, when, text) => ((when === 'since') === out ? text : ''));
  const text = blocks === raw ? raw : blocks.replace(LIST_GAP, '$1\n');

  return text.replace(INLINE, (_, before, since) => (out ? since : before));
}

export function forMueVersion(raw, out, file) {
  const text = choose(raw, out);
  const leftover = text.match(LEFTOVER);

  if (leftover) {
    throw new Error(`content: ${file} has a Mue 8 marker that isn’t closed: ${leftover[0]}`);
  }

  if (out) {
    const missing = text.split('\n').filter((line) => /\bTODO\b/.test(line));

    if (missing.length) {
      throw new Error(`content: ${file} still needs facts about Mue 8:\n${missing.join('\n')}`);
    }
  }

  return text;
}

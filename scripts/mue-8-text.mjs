/**
 * Text in content/ that depends on whether Mue 8 is out (MUE_8_IS_OUT in app/lib/constants/site.ts).
 *
 * In a sentence, a table or the frontmatter:  {{before => since}}, where either side can be empty.
 * Around whole paragraphs or list items:      <!-- before mue 8 --> or <!-- since mue 8 --> … <!-- end -->
 *
 * TODO on the "since" side is a fact that can only be known after the release.
 */
const INLINE = /\{\{((?:(?!\}\}|=>).)*?) ?=> ?((?:(?!\}\}|=>).)*)\}\}/g;
const BLOCK = /<!-- (before|since) mue 8 -->\n+([\s\S]*?)<!-- end -->\n*/g;
const LEFTOVER = /\{\{.*=>.*|<!-- (?:before|since|end)\b.*/;

/** List items that a block kept apart: a blank line between them would space the whole list out. */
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

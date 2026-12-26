import { mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

import { SITE_URL } from '../app/lib/constants/site.ts';

const publicDir = join(process.cwd(), 'public');

/** What llms-full.txt has, in this order. The design system and the blog would double its size. */
const FULL_TEXT = [
  '/docs/',
  '/integrations',
  '/use-cases',
  '/pricing',
  '/compare',
  '/alternatives',
  '/guides',
];
const NOT_IN_FULL_TEXT = '/docs/design/';

const pages = new Map();

const CODE = /(^```[\s\S]*?^```|`[^`\n]*`)/gm;
const LINK = /\]\((?!https?:|mailto:|#)([^)\s]+)\)/g;

/** Makes the links outside code work wherever the text is pasted. */
function withFullLinks(markdown, resolve = (href) => href) {
  const full = (_, href) => {
    const path = resolve(href);
    return path.startsWith('/') ? `](${SITE_URL}${path})` : `](${path})`;
  };

  return markdown
    .split(CODE)
    .map((part, index) => (index % 2 ? part : part.replace(LINK, full)))
    .join('');
}

export function asMarkdownPage({ title, heading = title, description, body, resolve }) {
  return [`# ${heading}`, description && `> ${description}`, withFullLinks(body.trim(), resolve)]
    .filter(Boolean)
    .join('\n\n');
}

/** Removes the pages of the last run, so one that was renamed doesn't stay. */
export async function clearMarkdown() {
  const files = await readdir(publicDir, { recursive: true });

  await Promise.all(
    files.filter((file) => file.endsWith('.md')).map((file) => rm(join(publicDir, file))),
  );
}

export async function writeMarkdown(path, text) {
  const file = join(publicDir, `${path}.md`);
  const footer = `---\n\nThis page: ${SITE_URL}${path}\nAll pages: ${SITE_URL}/llms.txt`;

  pages.set(path, text);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, `${text}\n\n${footer}\n`);
}

export async function writeFullText() {
  const paths = [...pages.keys()].sort();

  const chosen = FULL_TEXT.flatMap((start) =>
    paths.filter((path) => path.startsWith(start) && !path.startsWith(NOT_IN_FULL_TEXT)),
  );

  const text = chosen.map((path) => `Page: ${SITE_URL}${path}\n\n${pages.get(path)}`);
  await writeFile(join(publicDir, 'llms-full.txt'), `${text.join('\n\n---\n\n')}\n`);
}

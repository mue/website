import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { basename, dirname, join, posix, relative, sep } from 'node:path';

import { toString } from 'hast-util-to-string';

import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeRaw from 'rehype-raw';
import rehypeSlug from 'rehype-slug';
import rehypeStringify from 'rehype-stringify';
import { remark } from 'remark';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';

import sharp from 'sharp';
import { visit } from 'unist-util-visit';
import { parse as parseYaml } from 'yaml';

import { MUE_8_IS_OUT, SITE_URL } from '../app/lib/constants/site.ts';
import { asMarkdownPage, clearMarkdown, writeFullText, writeMarkdown } from './markdown-pages.mjs';
import { forMueVersion } from './mue-8-text.mjs';
import { addWidgetExamples } from './widget-examples.tsx';
import { COVER_PHOTOS } from '../app/lib/cover-photos.ts';
import { showcaseItems } from '../app/lib/showcase.ts';

const root = process.cwd();
const contentDir = join(root, 'content');

const uiDir = join(root, 'node_modules', '@mue', 'ui');

const CHANGELOG = 'CHANGELOG.md';

/** Packages whose own docs are pages here, at /docs/<section>. */
const PACKAGES = [
  { dir: uiDir, section: 'design', includes: () => true, extras: [CHANGELOG] },
  {
    dir: join(root, 'node_modules', '@mue', 'widget-kit'),
    section: 'widgets',
    // the rest is for people who use the package in code
    includes: (file) => !file.startsWith('docs/developing/'),
    extras: [],
    prepare: addWidgetExamples,
  },
];

const outFile = join(root, 'app', 'lib', 'content.generated.ts');
const tokensFile = join(root, 'app', 'lib', 'design-tokens.generated.ts');
const ogCoverDir = join(root, '.og-cache', 'blog');

const HEADING_LINK_CLASSES = {
  blog: ['no-underline'],
  docs: ['no-underline', 'font-medium', 'text-inherit', 'hover:text-foreground'],
  article: ['no-underline', 'text-inherit', 'hover:text-foreground'],
};

/** Folders of content/ whose files are pages with their own route. */
const ARTICLE_FOLDERS = [
  'alternatives',
  'compare',
  'guides',
  'integrations',
  'pricing',
  'use-cases',
];

/** Lets a wide table scroll by itself on a small screen, with the keyboard too. */
function scrollableTable(node) {
  const table = { ...node };

  Object.assign(node, {
    tagName: 'div',
    properties: { className: ['article-table'], role: 'region', ariaLabel: 'Table', tabIndex: 0 },
    children: [table],
  });
}

async function describeImage(node) {
  const src = String(node.properties.src);
  if (!src.startsWith('/')) return;

  const { width, height } = await sharp(join(root, 'public', src)).metadata();
  Object.assign(node.properties, { width, height, loading: 'lazy', decoding: 'async' });
}

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });

  const files = await Promise.all(
    entries.map((entry) => {
      const full = join(dir, entry.name);

      if (entry.isDirectory()) return walk(full);
      return entry.name.endsWith('.md') ? [full] : [];
    }),
  );

  return files.flat();
}

const FRONTMATTER_REGEX = /^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/;

function parseFrontmatter(raw) {
  const match = raw.replace(/\r\n/g, '\n').match(FRONTMATTER_REGEX);
  if (!match) return { data: {}, body: raw };

  const [, yamlSource, body] = match;
  try {
    return { data: (yamlSource.trim() ? parseYaml(yamlSource) : {}) ?? {}, body };
  } catch {
    return { data: {}, body: raw };
  }
}

async function renderMarkdown(markdown, kind, resolveLink) {
  const toc = [];

  const images = [];
  const file = await remark()
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeSlug)
    .use(rehypeAutolinkHeadings, {
      behavior: 'wrap',
      properties: { className: HEADING_LINK_CLASSES[kind] },
    })
    .use(rehypeRaw)
    .use(() => (tree) => {
      visit(tree, 'element', (node) => {
        if (resolveLink && node.tagName === 'a') {
          node.properties.href = resolveLink(String(node.properties.href));
        }

        if (kind === 'blog' && node.tagName === 'img') images.push(node.properties.src);
        if (kind === 'blog') return;
        if (!/^h[2-4]$/.test(node.tagName) || !node.properties?.id) return;

        toc.push({
          id: String(node.properties.id),
          title: toString(node),
          depth: Number(node.tagName[1]),
        });
      });
    })
    .use(() => async (tree) => {
      if (kind !== 'article') return;

      const tables = [];
      const pictures = [];

      visit(tree, 'element', (node) => {
        if (node.tagName === 'table') tables.push(node);
        if (node.tagName === 'img') pictures.push(node);
      });

      tables.forEach(scrollableTable);
      await Promise.all(pictures.map(describeImage));
    })
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(markdown);
  return { html: String(file), toc, images };
}

await mkdir(ogCoverDir, { recursive: true });

const artwork = [
  '/muetab_screenshot_2.webp',
  COVER_PHOTOS[0].src,
  COVER_PHOTOS[3].src,
  ...showcaseItems.map((setup) => setup.imageUrl),
];

await Promise.all(
  artwork.map(async (src) => {
    const output = join(root, '.og-cache', src + '.jpg');
    await mkdir(dirname(output), { recursive: true });
    await sharp(join(root, 'public', src))
      .resize(1200, 630)
      .jpeg({ quality: 90 })
      .toFile(output);
  }),
);

const textMask = Buffer.from(`
  <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <linearGradient id="fade" x2="0" y2="1">
      <stop offset="18%" />
      <stop offset="34%" stop-opacity="0" />
      <stop offset="52%" stop-opacity="0" />
      <stop offset="73%" />
    </linearGradient>
    <rect width="1200" height="630" fill="url(#fade)" />
  </svg>`);

async function ogCover(file, images) {
  const output = join(ogCoverDir, basename(file, '.md') + '.jpg');
  for (const image of new Set(images)) {
    if (typeof image !== 'string' || !image.startsWith('/') || image.startsWith('//')) continue;

    try {
      const cover = sharp(join(root, 'public', image.split(/[?#]/)[0])).resize(1200, 630);
      const softEdges = await cover
        .clone()
        .blur(9)
        .composite([{ input: textMask, blend: 'dest-in' }])
        .png()
        .toBuffer();

      await cover
        .composite([{ input: softEdges }])
        .jpeg({ quality: 90 })
        .toFile(output);
      return;
    } catch {
      console.warn(`content: no share card cover for ${image}`);
    }
  }

  await rm(output, { force: true });
}

async function blurPlaceholder(existing, image) {
  const local = typeof image === 'string' && image.startsWith('/');
  const raster = typeof existing === 'string' && existing.match(/^data:image\/[\w+]+;base64,(.+)$/);

  if (!local && !raster) return existing;

  try {
    const { data, info } = await sharp(
      local ? join(root, 'public', image) : Buffer.from(raster[1], 'base64'),
    )
      .resize(16, 16, { fit: 'inside' })
      .webp({ quality: 50 })
      .toBuffer({ resolveWithObject: true });

    const { width: w, height: h } = info;
    const svg =
      `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${w} ${h}' preserveAspectRatio='xMidYMid slice'>` +
      `<filter id='b' color-interpolation-filters='sRGB'><feGaussianBlur stdDeviation='1'/>` +
      `<feComponentTransfer><feFuncA type='discrete' tableValues='1 1'/></feComponentTransfer></filter>` +
      `<image width='${w}' height='${h}' filter='url(#b)' href='data:image/webp;base64,${data.toString('base64')}'/></svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  } catch {
    console.warn(`content: no blurred placeholder for ${image}`);
    return existing;
  }
}

const publicDirOf = ({ section }) => join(root, 'public', 'docs', section);

// A package's pages in the order its llms.txt lists them, then its extras.
async function listPages({ dir, includes, extras }) {
  const llms = await readFile(join(dir, 'llms.txt'), 'utf8');
  const order = [...llms.matchAll(/\]\(([^)\s]+\.md)\)/g)].map((match) => match[1]);
  const docs = (await walk(join(dir, 'docs'))).map((file) =>
    relative(dir, file).split(sep).join('/'),
  );

  const missing = order.filter((file) => !docs.includes(file));
  if (missing.length) throw new Error(`content: ${dir} has no ${missing.join(', ')}`);

  const position = (file) => (order.includes(file) ? order.indexOf(file) : order.length);
  docs.sort((a, b) => position(a) - position(b) || a.localeCompare(b));

  return [...docs.filter(includes), ...extras];
}

function pageSlug(file) {
  return file === CHANGELOG ? 'changelog' : file.replace(/^docs\//, '').replace(/\.md$/, '');
}

function linkResolver({ section }, file, pages) {
  return (href) => {
    if (/^([a-z][a-z\d+.-]*:|\/|#)/i.test(href)) return href;

    const [path, hash] = href.split('#');
    const target = posix.join(posix.dirname(file), path);
    if (!pages.includes(target)) throw new Error(`content: ${file} links to missing ${target}`);

    return `/docs/${section}/${pageSlug(target)}${hash ? `#${hash}` : ''}`;
  };
}

async function renderPage(source, file, order, pages) {
  const { dir, section, prepare = (markdown) => markdown } = source;
  const raw = await readFile(join(dir, file), 'utf8');
  const { data, body } = parseFrontmatter(raw);
  const [firstLine] = body.split('\n');
  const heading = firstLine.startsWith('# ') ? firstLine.slice(2) : undefined;
  const content = heading ? body.slice(firstLine.length).trimStart() : body;
  const { html, toc } = await renderMarkdown(
    prepare(content),
    'docs',
    linkResolver(source, file, pages),
  );

  const slug = pageSlug(file);
  const description =
    file === CHANGELOG ? 'What changed in each version of the package.' : data.description;

  const path = `/docs/${section}/${slug}`;
  const resolve = linkResolver(source, file, pages);

  await writeMarkdown(
    path,
    asMarkdownPage({ title: data.title ?? heading, description, body: content, resolve }),
  );

  const entry = {
    data: { title: heading, ...data, description, order },
    html,
    toc,
    wordCount: content.split(/\s+/).filter(Boolean).length,
    firstParagraph: content.split('\n\n')[0] ?? '',
  };

  return `  ${JSON.stringify(`/content/docs/${section}/${slug}.md`)}: ${JSON.stringify(entry)},`;
}

async function writeLlms(source, pages) {
  const llms = await readFile(join(source.dir, 'llms.txt'), 'utf8');
  const { repository } = JSON.parse(await readFile(join(source.dir, 'package.json'), 'utf8'));
  const github = `https://github.com/${repository.replace('github:', '')}/tree/main`;

  const linked = llms.replace(/\]\((?!https?:)([^)\s]+)\)/g, (_, file) =>
    pages.includes(file)
      ? `](${SITE_URL}/docs/${source.section}/${pageSlug(file)}.md)`
      : `](${github}/${file})`,
  );

  await writeFile(join(publicDirOf(source), 'llms.txt'), linked);
}

async function writeUiTokens() {
  const theme = await readFile(join(uiDir, 'theme.css'), 'utf8');
  const { version } = JSON.parse(await readFile(join(uiDir, 'package.json'), 'utf8'));

  const readBlock = (selector) => {
    const block = theme.split(`${selector} {`)[1]?.split('}')[0];
    if (!block) throw new Error(`content: @mue/ui theme.css has no ${selector} block`);

    return Object.fromEntries(
      [...block.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value]),
    );
  };

  const light = readBlock(':root');
  const tokens = { light, dark: { ...light, ...readBlock('.dark') } };

  await writeFile(
    tokensFile,
    `// Generated by scripts/generate-content.mjs. Do not edit.\n` +
      `export const uiVersion = ${JSON.stringify(version)};\n\n` +
      `export const uiTokens = ${JSON.stringify(tokens, null, 2)};\n`,
  );
}

await writeUiTokens();
await clearMarkdown();

const packageEntries = [];

for (const source of PACKAGES) {
  await rm(publicDirOf(source), { recursive: true, force: true });
  await mkdir(publicDirOf(source), { recursive: true });

  const pages = await listPages(source);
  await writeLlms(source, pages);
  packageEntries.push(
    ...(await Promise.all(pages.map((file, index) => renderPage(source, file, index, pages)))),
  );
}

const files = (await walk(contentDir)).sort();
const entries = await Promise.all(
  files.map(async (file) => {
    const key = '/' + relative(root, file).split(sep).join('/');
    const folder = key.split('/')[2];
    const kind = ARTICLE_FOLDERS.includes(folder) ? 'article' : folder === 'docs' ? 'docs' : 'blog';

    const raw = forMueVersion(await readFile(file, 'utf8'), MUE_8_IS_OUT, key);
    const { data, body } = parseFrontmatter(raw);
    const { html, toc, images } = await renderMarkdown(body, kind);

    const path = key.replace(/^\/content/, '').replace(/(\/index)?\.md$/, '');
    await writeMarkdown(path, asMarkdownPage({ ...data, body }));

    if (kind === 'blog') {
      const placeholder = await blurPlaceholder(data.imagePlaceholder, data.image);
      if (placeholder) data.imagePlaceholder = placeholder;
      await ogCover(file, [data.image, ...images]);
    }

    const entry = {
      data,
      html,
      toc,
      wordCount: body.split(/\s+/).filter(Boolean).length,
      firstParagraph: body.split('\n\n')[0] ?? '',
    };

    return `  ${JSON.stringify(key)}: ${JSON.stringify(entry)},`;
  }),
);

await writeFile(
  outFile,
  `// Generated by scripts/generate-content.mjs. Do not edit.\n` +
    `export type ContentEntry = {\n` +
    `  data: Record<string, unknown>;\n` +
    `  html: string;\n` +
    `  toc: { id: string; title: string; depth: number }[];\n` +
    `  wordCount: number;\n` +
    `  firstParagraph: string;\n` +
    `};\n\n` +
    `export const contentFiles: Record<string, ContentEntry> = {\n${[...entries, ...packageEntries].join('\n')}\n};\n`,
);

await writeFullText();

console.log(`content: rendered ${files.length + packageEntries.length} files`);

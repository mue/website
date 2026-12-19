// Turns content/**/*.md into app/lib/content.generated.ts: frontmatter parsed and Markdown
// rendered to HTML here, at build time, so blog and docs pages on Cloudflare Workers ship
// finished HTML instead of a Markdown pipeline (and there is no fs there to read files).
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { basename, dirname, join, relative, sep } from 'node:path';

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

import { COVER_PHOTOS } from '../app/lib/cover-photos.ts';
import { showcaseItems } from '../app/lib/showcase.ts';

const root = process.cwd();
const contentDir = join(root, 'content');
const outFile = join(root, 'app', 'lib', 'content.generated.ts');
// JPEG copies of blog covers for the share cards: the
// renderer there cannot decode WebP. Read at build time only, so they stay out of the bundle.
const ogCoverDir = join(root, '.og-cache', 'blog');

/** Heading link classes differ between the blog and the docs. */
const HEADING_LINK_CLASSES = {
  blog: ['no-underline'],
  docs: ['no-underline', 'font-medium', 'text-inherit', 'hover:text-foreground'],
};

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
    // malformed frontmatter: treat the whole file as the body
    return { data: {}, body: raw };
  }
}

async function renderMarkdown(markdown, kind) {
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
        if (kind === 'blog' && node.tagName === 'img') images.push(node.properties.src);
        if (kind !== 'docs') return;
        if (!/^h[2-4]$/.test(node.tagName) || !node.properties?.id) return;
        toc.push({
          id: String(node.properties.id),
          title: toString(node),
          depth: Number(node.tagName[1]),
        });
      });
    })
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(markdown);
  return { html: String(file), toc, images };
}

await mkdir(ogCoverDir, { recursive: true });

// Satori needs JPEGs for local WebP screenshots, too. Keep the original public paths
// under the build cache so each route can select the same artwork as its page.
const artwork = [
  '/muetab_screenshot_2.webp',
  COVER_PHOTOS[0].src,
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

// Soften screenshot text behind the masthead and title. Keep the centre in focus.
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
  // Never serve stale artwork when a post loses its cover.
  await rm(output, { force: true });
}

/**
 * A blurred preview painted behind a cover while it loads: the frontmatter's tiny thumbnail (or
 * one made from the local cover) inside an SVG blur, the way next/image builds its own, so it
 * reads as a soft wash rather than a few stretched pixels and costs a few hundred bytes inline.
 */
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
    // the discrete alpha keeps the blur from fading the edges to transparent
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

const files = (await walk(contentDir)).sort();
const entries = await Promise.all(
  files.map(async (file) => {
    const key = '/' + relative(root, file).split(sep).join('/');
    const kind = key.startsWith('/content/docs/') ? 'docs' : 'blog';
    const { data, body } = parseFrontmatter(await readFile(file, 'utf8'));
    const { html, toc, images } = await renderMarkdown(body, kind);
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
    `export const contentFiles: Record<string, ContentEntry> = {\n${entries.join('\n')}\n};\n`,
);
console.log(`content: rendered ${files.length} files`);

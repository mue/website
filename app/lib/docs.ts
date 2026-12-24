import { type ContentEntry, contentFiles } from '@/app/lib/content.generated';

export type TocItem = { id: string; title: string; depth: number };
export type DocFrontmatter = {
  title?: string;
  slug?: string;
  description?: string;
  order?: number;
  hidden?: boolean;
};

export type LoadedDoc = {
  frontmatter: DocFrontmatter & { title: string };
  slug: string[];
  content: string;
  toc: TocItem[];
  wordCount: number;
};

export type DocTreeNode = {
  title: string;
  slug: string[];
  href: string;
  description?: string;
  order: number;
  hasPage: boolean;
  children?: DocTreeNode[];
};

type DocEntry = {
  frontmatter: DocFrontmatter;
  slug: string[];
  entry: ContentEntry;
};

const DOCS_PATH = '/content/docs/';

/** Sections in the order the sidebar lists them, after the pages that aren't in one. */
const sections: Partial<Record<string, Partial<DocTreeNode>>> = {
  marketplace: { order: 10, description: 'Make and submit widgets, setups and packs.' },
  widgets: { order: 11, title: 'Making widgets', description: 'Build a widget without code.' },
  api: {
    order: 12,
    title: 'API',
    description: 'The open REST API behind Mue’s images and quotes.',
  },
  design: {
    order: 13,
    title: 'Design system',
    description: 'Tokens and components shared by every Mue product.',
    hasPage: true,
  },
};

const mueDocs = { shortName: 'Docs', path: '/docs', repository: 'https://github.com/mue/docs' };

/** The docs of @mue/ui, which scripts/generate-content.mjs reads from the package. */
export const designDocs = {
  shortName: 'Design',
  path: '/docs/design',
  repository: 'https://github.com/mue/ui',
};

/** The guides of @mue/widget-kit, read from the package the same way. */
const widgetDocs = {
  shortName: 'Widgets',
  path: '/docs/widgets',
  repository: 'https://github.com/mue/widget-kit',
};

/** Which project a page documents. */
export const docsSource = (slug: string[]) =>
  slug[0] === 'design' ? designDocs : slug[0] === 'widgets' ? widgetDocs : mueDocs;

function formatTitleFromSlug(slug: string) {
  const title = slug.replaceAll('-', ' ');
  return title.charAt(0).toUpperCase() + title.slice(1);
}

const docEntries: DocEntry[] = Object.entries(contentFiles)
  .filter(([path]) => path.startsWith(DOCS_PATH))
  .map(([filePath, entry]) => {
    const frontmatter = entry.data as DocFrontmatter;
    const relative = filePath.slice(DOCS_PATH.length).replace(/\.(md|mdx)$/i, '');
    const slug = (frontmatter.slug?.replace(/^\/+|\/+$/g, '') ?? relative).split('/');

    return { frontmatter, slug, entry };
  });

function buildTree(): DocTreeNode[] {
  const root: DocTreeNode[] = [];

  for (const { frontmatter, slug } of docEntries) {
    if (frontmatter.hidden) continue;

    let nodes = root;

    slug.forEach((segment, index) => {
      const slugPath = slug.slice(0, index + 1);
      const href = `/docs/${slugPath.join('/')}`;
      const isLeaf = index === slug.length - 1;

      let node = nodes.find((n) => n.href === href);
      if (!node) {
        node = {
          title: formatTitleFromSlug(segment),
          slug: slugPath,
          href,
          order: frontmatter.order ?? 0,
          hasPage: false,
          ...sections[slugPath.join('/')],
        };
        nodes.push(node);
      }

      if (isLeaf) {
        node.title = frontmatter.title ?? node.title;
        node.description = frontmatter.description ?? node.description;
        node.order = frontmatter.order ?? node.order;
        node.hasPage = true;
      } else {
        nodes = node.children ??= [];
      }
    });
  }

  const sortNodes = (nodes: DocTreeNode[]) => {
    nodes.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
    nodes.forEach((node) => node.children && sortNodes(node.children));
  };

  sortNodes(root);
  return root;
}

export function flattenTree(tree: DocTreeNode[]): DocTreeNode[] {
  return tree.flatMap((node) => [node, ...flattenTree(node.children ?? [])]);
}

/** The pages and sections of the docs, as the sidebar shows them. */
export const docsTree = buildTree();

/** Every page and section in reading order. */
export const docsNodes = flattenTree(docsTree);

/** Every page in reading order, for the previous and next links. */
export const docsPages = docsNodes.filter((node) => node.hasPage);

export const findDocsNode = (slug: string[]) =>
  docsNodes.find((node) => node.slug.join('/') === slug.join('/'));

/** The sections a page is in, outermost first. */
export const docsAncestors = (slug: string[]) =>
  slug.slice(0, -1).flatMap((_, index) => findDocsNode(slug.slice(0, index + 1)) ?? []);

export function getDocBySlug(slug: string[]): LoadedDoc | null {
  const doc = docEntries.find((entry) => entry.slug.join('/') === slug.join('/'));
  if (!doc) return null;

  const { frontmatter, entry } = doc;

  return {
    frontmatter: {
      ...frontmatter,
      title: frontmatter.title ?? formatTitleFromSlug(slug.at(-1) ?? 'Document'),
    },
    slug,
    content: entry.html,
    toc: entry.toc,
    wordCount: entry.wordCount,
  };
}

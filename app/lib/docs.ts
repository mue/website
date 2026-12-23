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

export type DocMeta = {
  title: string;
  slug: string[];
  href: string;
  order: number;
  description?: string;
};

export type DocTreeNode = {
  title: string;
  slug: string[];
  href: string;
  order: number;
  hasPage: boolean;
  children?: DocTreeNode[];
};

type DocEntry = {
  frontmatter: DocFrontmatter;
  slug: string[];
  filePath: string;
  entry: ContentEntry;
};

function formatTitleFromSlug(slug: string) {
  const specialCases: Record<string, string> = { api: 'API' };
  return slug
    .split('-')
    .map(
      (token) =>
        specialCases[token.toLowerCase()] ?? token.charAt(0).toUpperCase() + token.slice(1),
    )
    .join(' ');
}

export type DocsCollection = {
  name: string;
  shortName: string;
  basePath: '/docs' | '/design';
  pageNoun: [one: string, many: string];
  repository: string;
  searchPlaceholder: string;
  getTree: () => Promise<DocTreeNode[]>;
  /** Every page in reading order, for the previous and next links. */
  getPages: () => Promise<DocTreeNode[]>;
  getBySlug: (slug: string[]) => Promise<LoadedDoc | null>;
  getAllMeta: () => Promise<DocMeta[]>;
};

type CollectionOptions = Omit<
  DocsCollection,
  'getTree' | 'getPages' | 'getBySlug' | 'getAllMeta'
> & {
  descriptions?: Record<string, string>;
  /** Pages to list under another page in the sidebar, by slug. Their URLs stay the same. */
  nested?: Record<string, string>;
};

export function flattenTree(tree: DocTreeNode[]): DocTreeNode[] {
  return tree.flatMap((node) => [node, ...flattenTree(node.children ?? [])]);
}

function createCollection({
  descriptions = {},
  nested = {},
  ...collection
}: CollectionOptions): DocsCollection {
  const { basePath } = collection;
  const contentPath = `/content${basePath}/`;

  const entries: DocEntry[] = Object.entries(contentFiles)
    .filter(([path]) => path.startsWith(contentPath))
    .map(([filePath, entry]) => {
      const data = entry.data as DocFrontmatter;
      const relative = filePath.slice(contentPath.length).replace(/\.(md|mdx)$/i, '');
      const slug = data.slug ? data.slug.replace(/^\/+|\/+$/g, '').split('/') : relative.split('/');

      return {
        frontmatter: { ...data, description: data.description ?? descriptions[relative] },
        slug,
        filePath,
        entry,
      };
    });

  async function getTree(): Promise<DocTreeNode[]> {
    const root: DocTreeNode[] = [];

    const ensureBranch = (entry: DocEntry) => {
      let nodes = root;

      entry.slug.forEach((segment, index) => {
        const slugPath = entry.slug.slice(0, index + 1);
        const slugKey = slugPath.join('/');
        const isLeaf = index === entry.slug.length - 1;

        let node = nodes.find((n) => n.slug.join('/') === slugKey);
        if (!node) {
          node = {
            title: isLeaf
              ? (entry.frontmatter.title ?? formatTitleFromSlug(segment))
              : formatTitleFromSlug(segment),
            slug: slugPath,
            href: `${basePath}/${slugPath.join('/')}`,
            order: entry.frontmatter.order ?? 0,
            hasPage: isLeaf,
            children: isLeaf ? undefined : [],
          };
          nodes.push(node);
        } else if (isLeaf) {
          node.title = entry.frontmatter.title ?? node.title;
          node.href = `${basePath}/${slugPath.join('/')}`;
          node.order = entry.frontmatter.order ?? node.order;
          node.hasPage = true;
        }

        if (!isLeaf) {
          node.children = node.children ?? [];
          nodes = node.children;
        }
      });
    };

    entries.filter((e) => !e.frontmatter.hidden).forEach(ensureBranch);

    const sortNodes = (nodes: DocTreeNode[]) => {
      nodes.sort((a, b) =>
        a.order !== b.order ? a.order - b.order : a.title.localeCompare(b.title),
      );

      nodes.forEach((n) => {
        if (n.children) {
          sortNodes(n.children);
          if (n.children.length === 0) delete n.children;
        }
      });
    };

    for (const [slug, parentSlug] of Object.entries(nested)) {
      const index = root.findIndex((node) => node.slug.join('/') === slug);
      const parent = root.find((node) => node.slug.join('/') === parentSlug);
      if (index === -1 || !parent) continue;

      parent.children = [...(parent.children ?? []), ...root.splice(index, 1)];
    }

    sortNodes(root);
    return root;
  }

  async function getBySlug(slugSegments: string[]): Promise<LoadedDoc | null> {
    const normalized = slugSegments.filter(Boolean);
    const entry = entries.find((e) => e.slug.join('/') === normalized.join('/'));
    if (!entry) return null;

    const { frontmatter } = entry;
    const title = frontmatter.title ?? formatTitleFromSlug(normalized.at(-1) ?? 'Document');

    return {
      frontmatter: { ...frontmatter, title },
      slug: normalized,
      content: entry.entry.html,
      toc: entry.entry.toc,
      wordCount: entry.entry.wordCount,
    };
  }

  async function getAllMeta(): Promise<DocMeta[]> {
    return entries
      .filter((e) => !e.frontmatter.hidden)
      .map((e) => ({
        title: e.frontmatter.title ?? formatTitleFromSlug(e.slug.at(-1) ?? 'Document'),
        slug: e.slug,
        href: `${basePath}/${e.slug.join('/')}`,
        order: e.frontmatter.order ?? 0,
        description: e.frontmatter.description,
      }));
  }

  async function getPages(): Promise<DocTreeNode[]> {
    const pages = flattenTree(await getTree()).filter((node) => node.hasPage);
    return Object.keys(nested).length > 0 ? pages.sort((a, b) => a.order - b.order) : pages;
  }

  return { ...collection, getTree, getPages, getBySlug, getAllMeta };
}

export const docs = createCollection({
  name: 'Documentation',
  shortName: 'Docs',
  basePath: '/docs',
  pageNoun: ['guide', 'guides'],
  repository: 'https://github.com/mue/docs',
  searchPlaceholder: 'Search documentation...',
});

/** The docs of @mue/ui, which scripts/generate-content.mjs reads from the package. */
export const design = createCollection({
  name: 'Design system',
  shortName: 'Design',
  basePath: '/design',
  pageNoun: ['page', 'pages'],
  repository: 'https://github.com/mue/ui',
  searchPlaceholder: 'Search the design system...',
  descriptions: { changelog: 'What changed in each version of the package.' },
  nested: { 'getting-started': 'introduction', changelog: 'introduction' },
});

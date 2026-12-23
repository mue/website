import { getAllBlogPosts } from '@/app/lib/blog';
import { SITE_URL } from '@/app/lib/constants/site';
import { type DocMeta, type DocTreeNode, design, docs } from '@/app/lib/docs';

export const dynamic = 'force-static';

function formatDocLink(node: DocTreeNode, metaBySlug: Map<string, DocMeta>): string {
  const meta = metaBySlug.get(node.slug.join('/'));
  const desc = meta?.description ? `: ${meta.description}` : '';
  return `- [${node.title}](${SITE_URL}${node.href})${desc}`;
}

function collectPages(node: DocTreeNode): DocTreeNode[] {
  const pages: DocTreeNode[] = [];
  if (node.hasPage) pages.push(node);

  for (const child of node.children ?? []) {
    pages.push(...collectPages(child));
  }

  return pages;
}

export async function GET() {
  const [tree, docsMeta, posts] = await Promise.all([
    docs.getTree(),
    docs.getAllMeta(),
    getAllBlogPosts(),
  ]);

  const metaBySlug = new Map(docsMeta.map((doc) => [doc.slug.join('/'), doc]));

  const lines: string[] = [
    '# Mue',
    '',
    '> A fast, open and free-to-use browser extension that gives a new, fresh and customisable tab page to modern browsers.',
    '',
    '## Main Pages',
    '',
    `- [Home](${SITE_URL}/): Overview of Mue Tab with a live preview.`,
    `- [Download](${SITE_URL}/download): Install Mue for Chrome, Edge, Firefox, and Whale.`,
    `- [Desktop](${SITE_URL}/desktop): Tray app that sets your wallpaper to Mue photos on Windows, macOS, and Linux.`,
    `- [Demo](${SITE_URL}/demo): Interactive browser preview of Mue.`,
    `- [Marketplace](${SITE_URL}/marketplace): Browse photo packs, quote packs, and preset settings.`,
    `- [Marketplace Collections](${SITE_URL}/marketplace/collections): Curated collections of marketplace items.`,
    `- [Marketplace Authors](${SITE_URL}/marketplace/authors): Creators contributing to the Mue marketplace.`,
    `- [Showcase](${SITE_URL}/showcase): Community setups and photography gallery.`,
    `- [Blog](${SITE_URL}/blog): News, updates, and release notes.`,
    `- [RSS Feed](${SITE_URL}/blog/feed.xml): Blog RSS 2.0 feed.`,
    '',
    '## Documentation',
    '',
  ];

  const topLevelPages = tree.filter((node) => node.hasPage && !node.children?.length);
  const topLevelSections = tree.filter((node) => node.children && node.children.length > 0);

  if (topLevelPages.length > 0) {
    lines.push('### Guides', '');
    for (const page of topLevelPages) {
      lines.push(formatDocLink(page, metaBySlug));
    }
    lines.push('');
  }

  for (const section of topLevelSections) {
    const pages = collectPages(section);
    if (pages.length === 0) continue;

    lines.push(`### ${section.title}`, '');
    for (const page of pages) {
      lines.push(formatDocLink(page, metaBySlug));
    }

    lines.push('');
  }

  lines.push(
    '## Design system',
    '',
    `- [${design.name}](${SITE_URL}/design): Tokens and React components shared by every Mue product.`,
    `- [Index for agents](${SITE_URL}/design/llms.txt): Every design system page as Markdown.`,
    '',
  );

  lines.push('## Recent Blog Posts', '');
  for (const post of posts.slice(0, 10)) {
    const date = post.frontmatter.date ? ` (${post.frontmatter.date.slice(0, 10)})` : '';
    const desc = post.excerpt ? `: ${post.excerpt}` : '';

    lines.push(`- [${post.frontmatter.title}](${SITE_URL}/blog/${post.slug})${date}${desc}`);
  }

  lines.push('');

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  });
}

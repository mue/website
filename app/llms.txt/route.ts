import { getAllBlogPosts } from '@/app/lib/blog';
import { SITE_URL } from '@/app/lib/constants/site';
import { type DocTreeNode, docsTree, flattenTree } from '@/app/lib/docs';

export const dynamic = 'force-static';

function formatDocLink({ title, href, description }: DocTreeNode): string {
  return `- [${title}](${SITE_URL}${href})${description ? `: ${description}` : ''}`;
}

export async function GET() {
  const posts = await getAllBlogPosts();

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
    `- [Marketplace](${SITE_URL}/marketplace): Browse widgets, setups, photo packs and quote packs.`,
    `- [Create for the marketplace](${SITE_URL}/marketplace/create): Make a widget without code, or share a setup, photos or quotes.`,
    `- [Marketplace Collections](${SITE_URL}/marketplace/collections): Curated collections of marketplace items.`,
    `- [Marketplace Authors](${SITE_URL}/marketplace/authors): Creators contributing to the Mue marketplace.`,
    `- [Showcase](${SITE_URL}/showcase): Community setups and photography gallery.`,
    `- [Blog](${SITE_URL}/blog): News, updates, and release notes.`,
    `- [RSS Feed](${SITE_URL}/blog/feed.xml): Blog RSS 2.0 feed.`,
    '',
    '## Documentation',
    '',
  ];

  const guides = docsTree.filter((node) => !node.children);
  const sections = docsTree.filter((node) => node.children && node.slug[0] !== 'design');

  lines.push('### Guides', '', ...guides.map(formatDocLink), '');

  for (const section of sections) {
    const index = section.slug[0] === 'widgets';

    const pages = flattenTree([section]).filter((node) => node.hasPage);
    lines.push(`### ${section.title}`, '', ...pages.map(formatDocLink));
    if (index) {
      lines.push(
        `- [Index for agents](${SITE_URL}/docs/widgets/llms.txt): Every widget guide as Markdown.`,
      );
    }
    lines.push('');
  }

  lines.push(
    '### Design system',
    '',
    `- [Design system](${SITE_URL}/docs/design): Tokens and React components shared by every Mue product.`,
    `- [Index for agents](${SITE_URL}/docs/design/llms.txt): Every design system page as Markdown.`,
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

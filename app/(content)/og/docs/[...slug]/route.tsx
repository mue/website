import { type DocTreeNode, getDocsTree } from '@/app/lib/docs';
import { docsCard } from '@/app/lib/og/docs';

// Next.js doesn't allow metadata files inside a catch-all segment. The docs page
// links to this route for both section indexes and individual guides.
export async function generateStaticParams() {
  function paths(nodes: DocTreeNode[]): { slug: string[] }[] {
    return nodes.flatMap((node) => [{ slug: node.slug }, ...paths(node.children ?? [])]);
  }
  return paths(await getDocsTree());
}

export async function GET(_: Request, { params }: { params: Promise<{ slug: string[] }> }) {
  return docsCard((await params).slug);
}

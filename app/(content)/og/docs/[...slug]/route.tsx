import { docs, flattenTree } from '@/app/lib/docs';
import { docsCard } from '@/app/lib/og/docs';

export async function generateStaticParams() {
  return flattenTree(await docs.getTree()).map(({ slug }) => ({ slug }));
}

export async function GET(_: Request, { params }: { params: Promise<{ slug: string[] }> }) {
  return docsCard((await params).slug);
}

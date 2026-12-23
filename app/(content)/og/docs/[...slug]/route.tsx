import { docsNodes } from '@/app/lib/docs';
import { docsCard } from '@/app/lib/og/docs';

export function generateStaticParams() {
  return docsNodes.map(({ slug }) => ({ slug }));
}

export async function GET(_: Request, { params }: { params: Promise<{ slug: string[] }> }) {
  return docsCard((await params).slug);
}

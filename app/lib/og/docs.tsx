import { docs, type DocsCollection, type DocTreeNode } from '@/app/lib/docs';

import { ogCard } from './card';
import { Outline } from './illustrations';

function Navigation({ nodes, active }: { nodes: DocTreeNode[]; active: string }) {
  const index = nodes.findIndex((node) => node.slug.join('/') === active);
  const start = Math.max(0, Math.min(index - 2, nodes.length - 5));

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: 440,
        padding: 18,
        gap: 4,
        background: '#202023',
        border: '1px solid #3a393d',
        borderRadius: 22,
        boxShadow: '0 20px 48px rgba(0,0,0,0.26)',
      }}
    >
      {nodes.slice(start, start + 5).map((node) => {
        const here = node.slug.join('/') === active;

        const color = here ? '#ff895d' : '#dddce0';
        return (
          <div
            key={node.href}
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '14px 18px',
              gap: 16,
              fontSize: 25,
              borderRadius: 12,
              color,
              backgroundColor: here ? '#492d25' : 'transparent',
            }}
          >
            <Outline name={node.children ? 'folder' : 'document'} size={26} color={color} />
            <div style={{ display: 'block', lineClamp: 1 }}>{node.title}</div>
          </div>
        );
      })}
    </div>
  );
}

const indexCards = {
  '/docs': { title: 'Mue documentation', description: 'Guides and API reference.' },
  '/design': {
    title: 'Mue design system',
    description: 'Tokens and components shared by every Mue product.',
  },
};

export async function docsCard(slug: string[] = [], collection: DocsCollection = docs) {
  const { basePath, shortName } = collection;
  const tree = await collection.getTree();
  const doc = slug.length ? await collection.getBySlug(slug) : null;

  let nodes = tree;
  let section: DocTreeNode | undefined;
  let current: DocTreeNode | undefined;

  for (const part of slug) {
    current = nodes.find((node) => node.slug.at(-1) === part);

    if (current?.children) {
      section = current;
      nodes = current.children;
    }
  }

  return ogCard({
    dark: true,
    label: section && current !== section ? `${shortName} · ${section.title}` : shortName,
    title: doc?.frontmatter.title ?? current?.title ?? indexCards[basePath].title,
    description: slug.length ? doc?.frontmatter.description : indexCards[basePath].description,
    path: basePath,
    illustration: <Navigation nodes={nodes} active={slug.join('/')} />,
  });
}

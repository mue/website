import {
  docsAncestors,
  docsSource,
  docsTree,
  findDocsNode,
  type DocTreeNode,
} from '@/app/lib/docs';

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

export function docsCard(slug: string[] = []) {
  const { shortName, path } = docsSource(slug);
  const page = findDocsNode(slug);
  const ancestors = docsAncestors(slug);

  const nodes = page?.children ?? ancestors.at(-1)?.children ?? docsTree;
  const section = ancestors.filter((node) => node.href !== path).at(-1);

  return ogCard({
    dark: true,
    label: section ? `${shortName} · ${section.title}` : shortName,
    title: page?.title ?? 'Mue documentation',
    description: page ? page.description : 'Guides, API reference and the design system.',
    path,
    illustration: <Navigation nodes={nodes} active={slug.join('/')} />,
  });
}

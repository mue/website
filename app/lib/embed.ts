/** What the extension adds to the address of a page it embeds. Links inside have to keep them. */
export const EMBED_PARAMS = ['embed', 'preview', 'theme', 'features'] as const;

export type EmbedSearch = Partial<Record<(typeof EMBED_PARAMS)[number], string>>;

export const isEmbedded = ({ embed }: EmbedSearch) => embed === 'true';

/** Mue 7 can't install widgets, so inside the extension they only show when it asks for them. */
export const showsWidgets = (search: EmbedSearch) =>
  !isEmbedded(search) || String(search.features).split(',').includes('widgets');

export function embedUrl(path: string, search: EmbedSearch) {
  if (!isEmbedded(search)) return path;

  const params = new URLSearchParams();

  for (const name of EMBED_PARAMS) {
    if (search[name]) params.set(name, String(search[name]));
  }

  return `${path}${path.includes('?') ? '&' : '?'}${params}`;
}

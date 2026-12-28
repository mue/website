export const EMBED_PARAMS = ['embed', 'preview', 'theme', 'features'] as const;

export type EmbedSearch = Partial<Record<(typeof EMBED_PARAMS)[number], string>>;

export const isEmbedded = ({ embed }: EmbedSearch) => embed === 'true';

const supports = (search: EmbedSearch, feature: string) => {
  return String(search.features).split(',').includes(feature);
};

export const showsWidgets = (search: EmbedSearch) => {
  return !isEmbedded(search) || supports(search, 'widgets');
};

export const showsHeading = (search: EmbedSearch) => {
  return isEmbedded(search) && supports(search, 'heading');
};

export function embedUrl(path: string, search: EmbedSearch) {
  if (!isEmbedded(search)) return path;

  const params = new URLSearchParams();

  for (const name of EMBED_PARAMS) {
    if (search[name]) params.set(name, String(search[name]));
  }

  return `${path}${path.includes('?') ? '&' : '?'}${params}`;
}

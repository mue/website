export type EmbedFont = { family?: unknown; source?: unknown };

const VARIABLE = '--font-lexend-deca';
const LINK_ID = 'embed-font';

const SOURCES: Record<string, string> = {
  google: 'https://fonts.googleapis.com/css2',
  bunny: 'https://fonts.bunny.net/css2',
};

const DEVICE_FONTS = ['system-ui', 'ui-rounded', 'serif', 'monospace', 'cursive'];
const FAMILY = /^[\p{L}\p{N} '_-]{1,60}$/u;

const WEIGHTS = [100, 200, 300, 400, 500, 600, 700, 800];
const STYLES = [0, 1].flatMap((italic) => WEIGHTS.map((weight) => `${italic},${weight}`)).join(';');

function loadFont(family: string, source: string) {
  const link =
    document.querySelector<HTMLLinkElement>(`#${LINK_ID}`) ?? document.createElement('link');

  const href = `${source}?family=${encodeURIComponent(family)}:ital,wght@${STYLES}&display=swap`;

  if (link.href === href) return;

  link.id = LINK_ID;
  link.rel = 'stylesheet';
  link.href = href;
  document.head.append(link);
}

export function showFont(font: EmbedFont | null | undefined) {
  const { style } = document.documentElement;
  const { family, source } = font ?? {};

  style.removeProperty(VARIABLE);

  if (typeof family !== 'string' || !FAMILY.test(family)) return;

  const ours = getComputedStyle(document.documentElement).getPropertyValue(VARIABLE);
  const onDevice = DEVICE_FONTS.includes(family);

  if (!onDevice) {
    loadFont(family, SOURCES[String(source)] ?? SOURCES.google!);
  }

  style.setProperty(VARIABLE, `${onDevice ? family : JSON.stringify(family)}, ${ours}`);
}

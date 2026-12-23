import type { CSSProperties } from 'react';

import { uiTokens } from '@/app/lib/design-tokens.generated';

export type TokenTheme = keyof typeof uiTokens;
export type TokenName = keyof typeof uiTokens.light;

const entries = (theme: TokenTheme) =>
  Object.entries(uiTokens[theme]).map(([name, value]) => [`--${name}`, value]);

/** Every token of one theme, for showing it whatever theme the page is in. */
export const themeStyle = (theme: TokenTheme): CSSProperties => Object.fromEntries(entries(theme));

export const themeCss = (theme: TokenTheme) =>
  entries(theme)
    .map(([name, value]) => `${name}:${value}`)
    .join(';');

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });

  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG 2 contrast ratio between two #rrggbb colours. */
export function contrast(first: string, second: string) {
  const [light, dark] = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (light + 0.05) / (dark + 0.05);
}

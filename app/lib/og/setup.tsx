/* oxlint-disable nextjs/no-img-element */
import type { Setup } from '@mue/widget-kit/setup';
import { backdropOf, screenFor } from '@mue/widget-kit/sketch';
import { drawSetup } from '@mue/widget-kit/sketch-view';
import { ImageResponse } from 'next/og';

import { SETUP_PHOTO } from '@/app/lib/cover-photos';
import { fontIcon, ICON_FONT } from '@/app/lib/og/icons';
import { edgeCachedFetch, HOUR } from '@/app/lib/edge-cache';
import { publicJpeg } from '@/app/lib/og/asset';
import { OG_SIZE, type ImageFont } from '@/app/lib/og/card';
import { OG_FONTS } from '@/app/lib/og/fonts';
import { fontSheet, fontsOf } from '@/app/lib/setup-fonts';

const FACE =
  /font-family: '([^']+)'[^}]*?url\((https:\/\/fonts\.bunny\.net\/[\w./-]+-latin-([1-9]00)-normal\.woff)\)/g;
const MOST_FILES = 6;
const LARGEST_FILE = 400_000;

async function loadFonts(setup: Setup): Promise<ImageFont[]> {
  const fonts = fontsOf(setup);
  if (!fonts.length) return [ICON_FONT];

  try {
    const signal = AbortSignal.timeout(2500);
    const sheet = await edgeCachedFetch(fontSheet(fonts), 24 * HOUR, { signal });
    if (!sheet.ok) return [ICON_FONT];

    const faces = [...(await sheet.text()).matchAll(FACE)].slice(0, MOST_FILES);

    const loaded = await Promise.all(
      faces.map(async ([, name, url, weight]) => {
        const file = await edgeCachedFetch(url, 24 * HOUR, { signal }).catch(() => null);
        const data = file?.ok ? await file.arrayBuffer().catch(() => null) : null;

        return data && data.byteLength < LARGEST_FILE
          ? { name, data, weight: Number(weight) as ImageFont['weight'], style: 'normal' as const }
          : null;
      }),
    );

    return [ICON_FONT, ...loaded.filter((font) => !!font)];
  } catch {
    return [ICON_FONT];
  }
}

const MOST_WIDGETS = 14;

function withFewer(setup: Setup): Setup {
  let room = MOST_WIDGETS;

  const widgets = setup.widgets?.flatMap((widget) => {
    if (room <= 0) return [];

    const items = widget.items?.slice(0, room);
    room -= items?.length ?? 1;

    return [{ ...widget, ...(items && { items }) }];
  });

  return { ...setup, ...(widgets && { widgets }) };
}

type Size = { width: number; height: number };

async function drawPage(shared: Setup, { width, height }: Size) {
  const setup = withFewer(shared);
  const { photo, filter, blur } = backdropOf(setup.look ?? {});
  const image = photo ? await publicJpeg(SETUP_PHOTO) : undefined;
  const screen = screenFor(setup, width / height);
  const softness = blur ? `blur(${(blur * width) / screen.width}px)` : '';

  return (
    <div
      style={{
        display: 'flex',
        position: 'relative',
        width,
        height,
        backgroundColor: '#2e2e2e',
      }}
    >
      {image && (
        <img
          src={image}
          width={width}
          height={height}
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            objectFit: 'cover',
            ...((filter || softness) && { filter: `${softness} ${filter}`.trim() }),
          }}
        />
      )}

      {drawSetup(setup, {
        screen,
        shade: 'dark',
        icon: fontIcon,
        font: 'Lexend Deca',
        unit: (pixels) => `${(pixels * width) / screen.width}px`,
      })}
    </div>
  );
}

export async function setupFrame(setup: Setup) {
  const [page, fonts] = await Promise.all([
    drawPage(setup, { width: 540, height: 338 }),
    loadFonts(setup),
  ]);

  return {
    fonts,
    illustration: (
      <div
        style={{
          display: 'flex',
          flexShrink: 0,
          overflow: 'hidden',
          borderRadius: 24,
          boxShadow: '0 24px 60px rgba(75,0,0,0.34)',
        }}
      >
        {page}
      </div>
    ),
  };
}

export async function setupCard(setup: Setup) {
  const [page, fonts] = await Promise.all([drawPage(setup, OG_SIZE), loadFonts(setup)]);

  return new ImageResponse(page, { ...OG_SIZE, fonts: [...OG_FONTS, ...fonts] });
}

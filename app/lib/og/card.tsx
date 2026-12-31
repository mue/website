/* oxlint-disable nextjs/no-img-element */
import { ImageResponse } from 'next/og';
import type { ReactNode } from 'react';

import Logo from '@/app/components/Logo';
import { OG_FONTS } from '@/app/lib/og/fonts';

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = 'image/png';
export const BRAND_GRADIENT =
  'linear-gradient(221deg, #ff7626 0%, #ff5c25 20%, #d21a11 57%, #dd3b67 100%)';

export type Artwork = {
  src: string;
  photographer?: string;
  icon?: boolean;
};

export type ImageFont = NonNullable<
  NonNullable<ConstructorParameters<typeof ImageResponse>[1]>['fonts']
>[number];

export type OgCardProps = {
  label?: string;
  title: string;
  description?: ReactNode;
  path: string;
  dark?: boolean;
  illustration?: ReactNode;
  fonts?: ImageFont[];
  image?: Artwork;
  quote?: { text: string; author?: string };
};

function Quote({ text, author }: NonNullable<OgCardProps['quote']>) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        width: 486,
        padding: '32px 38px',
        backgroundColor: 'rgba(15,14,13,0.8)',
        borderRadius: 24,
        border: '1px solid rgba(255,255,255,0.32)',
      }}
    >
      <div style={{ display: 'block', fontSize: 30, lineHeight: 1.3, lineClamp: 5 }}>
        {'“' + text + '”'}
      </div>
      {author && (
        <div style={{ display: 'block', lineClamp: 1, marginTop: 20, fontSize: 24, opacity: 0.8 }}>
          — {author}
        </div>
      )}
    </div>
  );
}

export function Wordmark({ outlined = true }: { outlined?: boolean }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center' }}>
      <div
        style={{
          display: 'flex',
          borderRadius: 40,
          border: outlined ? '3px solid white' : '0px solid transparent',
        }}
      >
        <Logo width={66} height={66} />
      </div>
      <div style={{ fontSize: 40, letterSpacing: -2, fontWeight: 700, marginLeft: 12 }}>Mue</div>
    </div>
  );
}

export function ogCard({
  label,
  title,
  description,
  path,
  image,
  quote,
  dark,
  illustration,
  fonts = [],
}: OgCardProps) {
  const cover = image?.icon ? undefined : image;
  const photographer = cover?.photographer;
  const side = Boolean(quote || image?.icon || illustration);
  const fontSize = side
    ? Math.max(44, Math.min(56, 80 - title.length))
    : Math.max(52, Math.min(76, 96 - title.length));

  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        height: '100%',
        backgroundColor: '#14110f',
        color: 'white',
        fontFamily: 'Lexend Deca',
      }}
    >
      {cover && (
        <img
          src={cover.src}
          width={1200}
          height={630}
          style={{ position: 'absolute', objectFit: 'cover' }}
        />
      )}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          backgroundImage: cover
            ? 'linear-gradient(180deg, rgba(9,8,7,0.80) 0%, rgba(9,8,7,0.54) 16%, rgba(9,8,7,0.05) 36%, rgba(9,8,7,0.20) 48%, rgba(9,8,7,0.64) 73%, rgba(9,8,7,0.94) 100%)'
            : dark
              ? 'linear-gradient(125deg, #101012 15%, #1b1a1e 65%, #30211f 100%)'
              : BRAND_GRADIENT,
        }}
      />
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          padding: '48px 58px 56px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <Wordmark outlined={!cover && !dark} />
          {label && (
            <div
              style={{
                marginLeft: 22,
                paddingLeft: 22,
                borderLeft: '2px solid rgba(255,255,255,0.5)',
                fontSize: 26,
              }}
            >
              {label}
            </div>
          )}
          <div
            style={{
              display: 'block',
              marginLeft: 'auto',
              maxWidth: 460,
              lineClamp: 1,
              fontSize: 23,
              opacity: 0.9,
            }}
          >
            {`muetab.com${path === '/' ? '' : path}`}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flex: 1,
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              width: side ? 550 : 1084,
              marginTop: 'auto',
            }}
          >
            <div
              style={{
                display: 'block',
                lineClamp: side ? 3 : 2,
                maxWidth: !description && photographer ? 750 : '100%',
                fontSize,
                fontWeight: 700,
                lineHeight: 1.08,
                letterSpacing: -0.04 * fontSize,
                textShadow: '0 2px 16px rgba(0,0,0,0.24)',
              }}
            >
              {title}
            </div>
            {typeof description === 'string' ? (
              <div
                style={{
                  display: 'block',
                  marginTop: 14,
                  lineClamp: 2,
                  fontSize: 26,
                  lineHeight: 1.3,
                  maxWidth: side ? 530 : photographer ? 750 : 990,
                  opacity: 0.92,
                }}
              >
                {description}
              </div>
            ) : (
              description
            )}
          </div>
          {illustration}

          {quote ? (
            <Quote {...quote} />
          ) : (
            image?.icon && (
              <div
                style={{
                  display: 'flex',
                  padding: 28,
                  marginRight: 80,
                  backgroundColor: 'rgba(15,14,13,0.80)',
                  border: '1px solid rgba(255,255,255,0.32)',
                  borderRadius: 44,
                }}
              >
                <img
                  src={image.src}
                  width={240}
                  height={240}
                  style={{ objectFit: 'contain', borderRadius: 20 }}
                />
              </div>
            )
          )}
        </div>

        {photographer && (
          <div
            style={{
              display: 'flex',
              position: 'absolute',
              right: 58,
              bottom: 60,
              alignItems: 'center',
              opacity: 0.82,
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
            >
              <path d="M9 4h6l2 3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h3z" />
              <circle cx="12" cy="13" r="4" />
            </svg>
            <div
              style={{
                display: 'block',
                marginLeft: 10,
                maxWidth: 280,
                lineClamp: 1,
                fontSize: 21,
              }}
            >
              {photographer}
            </div>
          </div>
        )}
      </div>
    </div>,
    { ...OG_SIZE, fonts: [...OG_FONTS, ...fonts] },
  );
}

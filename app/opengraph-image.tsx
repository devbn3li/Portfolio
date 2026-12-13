import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { colors } from '@/lib/brand';
import { IDENTITY } from '@/components/site/content';

// OG image in the brand identity, laid out like the hero: the name across the
// full width and the role under it, then the pale slab with the sentence, the
// handle and his photo standing up out of it. Generated at build time.
export const alt = 'Mohamed Ali (devbn3li), full-stack software engineer in Cairo';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const PAD = 64;
// The name's width in em in the normal cut (see .hero-letters in globals.css).
const NAME_EM = 6.24;
const NAME_SIZE = Math.floor((size.width - PAD * 2) / NAME_EM);

const WIDE_TEXT = IDENTITY.handle;

// Fetches a subsetted TTF from Google Fonts (build-time only). `axes` is the
// css2 axis tuple, for example "wdth,wght@125,800".
async function loadGoogleFont(family: string, axes: string, text: string) {
  const url = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(
    family
  )}:${axes}&text=${encodeURIComponent(text)}`;
  const css = await (await fetch(url)).text();
  const resource = css.match(
    /src: url\((.+?)\) format\('(opentype|truetype)'\)/
  );
  if (resource) {
    const res = await fetch(resource[1]);
    if (res.ok) return res.arrayBuffer();
  }
  throw new Error(`Failed to load font: ${family}`);
}

const PHOTO = { width: 304, height: 380 };
// How far the photo stands above the slab.
const RISE = 44;

export default async function Image() {
  const [wide, heavy, photo] = await Promise.all([
    loadGoogleFont('Mona Sans', 'wdth,wght@125,800', WIDE_TEXT),
    loadGoogleFont(
      'Mona Sans',
      'wdth,wght@100,800',
      IDENTITY.name + IDENTITY.roleLine + IDENTITY.sentence
    ),
    // A JPEG copy of public/images/me/portrait.webp.
    readFile(join(process.cwd(), 'brand/og-portrait.jpg'), 'base64'),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          background: colors.paper,
          color: colors.ink,
        }}
      >
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: `0 ${PAD}px`,
          }}
        >
          <div
            style={{
              fontFamily: 'Mona',
              fontSize: NAME_SIZE,
              lineHeight: 0.9,
              letterSpacing: -0.03 * NAME_SIZE,
              marginLeft: -0.02 * NAME_SIZE,
              whiteSpace: 'nowrap',
            }}
          >
            {IDENTITY.name}
          </div>
          <div style={{ marginTop: 20, fontFamily: 'Mona', fontSize: 38, letterSpacing: -0.8 }}>
            {IDENTITY.roleLine}
          </div>
        </div>

        <div
          style={{
            height: PHOTO.height - RISE,
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            padding: `0 ${PAD}px`,
            background: colors.pale,
            color: colors.coal,
          }}
        >
          <div
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                maxWidth: 620,
                fontFamily: 'Mona',
                fontSize: 46,
                lineHeight: 1.12,
                letterSpacing: -1.15,
              }}
            >
              {IDENTITY.sentence}
            </div>
            {/* The wordmark: "dev" stands back. */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                marginTop: 26,
                fontFamily: 'Mona Wide',
                fontSize: 34,
                letterSpacing: -0.85,
              }}
            >
              <span style={{ color: colors.muted }}>dev</span>
              <span>bn3li</span>
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img
            src={`data:image/jpeg;base64,${photo}`}
            width={PHOTO.width}
            height={PHOTO.height}
            style={{ flexShrink: 0 }}
          />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Mona Wide', data: wide, weight: 800, style: 'normal' },
        { name: 'Mona', data: heavy, weight: 800, style: 'normal' },
      ],
    }
  );
}

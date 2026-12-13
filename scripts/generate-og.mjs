// Draws the link-preview image (the picture shown when the site's address is
// shared) and writes it to app/opengraph-image.jpg. Run after changing the
// name, the role line, the sentence, the photo or a colour:
//   node scripts/generate-og.mjs
// It is a file in the repository, not a route drawn on request: a preview
// image has to be there the moment a messaging app asks for it.
//
// Laid out like the hero: the name across the full width and the role under
// it, then the pale slab with the sentence, the handle and the photo standing
// up out of it.
import { readFile, writeFile } from 'node:fs/promises';
import { createElement as h } from 'react';
import { ImageResponse } from 'next/og.js';
import sharp from 'sharp';
import { IDENTITY } from '../components/site/content.ts';

const root = new URL('..', import.meta.url);
const at = (p) => new URL(p, root);

const data = JSON.parse(await readFile(at('brand/colors.json'), 'utf8'));
const colors = { ...data.fixed, ...data.light };

const size = { width: 1200, height: 630 };
const PAD = 64;
// The name's width in em in the normal cut (see .hero-letters in globals.css).
const NAME_EM = 6.24;
const NAME_SIZE = Math.floor((size.width - PAD * 2) / NAME_EM);
const PHOTO = { width: 304, height: 380 };
// How far the photo stands above the slab.
const RISE = 44;

// Fetches a subsetted TTF from Google Fonts. `axes` is the css2 axis tuple,
// for example "wdth,wght@125,800".
async function loadGoogleFont(family, axes, text) {
  const url = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(
    family
  )}:${axes}&text=${encodeURIComponent(text)}`;
  const css = await (await fetch(url)).text();
  const resource = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
  if (resource) {
    const res = await fetch(resource[1]);
    if (res.ok) return res.arrayBuffer();
  }
  throw new Error(`Failed to load font: ${family}`);
}

const [wide, heavy, photo] = await Promise.all([
  loadGoogleFont('Mona Sans', 'wdth,wght@125,800', IDENTITY.handle),
  loadGoogleFont(
    'Mona Sans',
    'wdth,wght@100,800',
    IDENTITY.name + IDENTITY.roleLine + IDENTITY.sentence
  ),
  // A JPEG copy of public/images/me/portrait.webp.
  readFile(at('brand/og-portrait.jpg'), 'base64'),
]);

const column = { display: 'flex', flexDirection: 'column' };

const picture = h(
  'div',
  {
    style: {
      ...column,
      width: '100%',
      height: '100%',
      background: colors.paper,
      color: colors.ink,
    },
  },
  h(
    'div',
    { style: { ...column, flex: 1, justifyContent: 'center', padding: `0 ${PAD}px` } },
    h(
      'div',
      {
        style: {
          fontFamily: 'Mona',
          fontSize: NAME_SIZE,
          lineHeight: 0.9,
          letterSpacing: -0.03 * NAME_SIZE,
          marginLeft: -0.02 * NAME_SIZE,
          whiteSpace: 'nowrap',
        },
      },
      IDENTITY.name
    ),
    h(
      'div',
      { style: { marginTop: 20, fontFamily: 'Mona', fontSize: 38, letterSpacing: -0.8 } },
      IDENTITY.roleLine
    )
  ),
  h(
    'div',
    {
      style: {
        height: PHOTO.height - RISE,
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        padding: `0 ${PAD}px`,
        background: colors.pale,
        color: colors.coal,
      },
    },
    h(
      'div',
      { style: { ...column, height: '100%', justifyContent: 'center' } },
      h(
        'div',
        {
          style: {
            maxWidth: 620,
            fontFamily: 'Mona',
            fontSize: 46,
            lineHeight: 1.12,
            letterSpacing: -1.15,
          },
        },
        IDENTITY.sentence
      ),
      // The wordmark: "dev" stands back.
      h(
        'div',
        {
          style: {
            display: 'flex',
            alignItems: 'center',
            marginTop: 26,
            fontFamily: 'Mona Wide',
            fontSize: 34,
            letterSpacing: -0.85,
          },
        },
        h('span', { style: { color: colors.muted } }, 'dev'),
        h('span', null, IDENTITY.handle.replace(/^dev/, ''))
      )
    ),
    h('img', {
      src: `data:image/jpeg;base64,${photo}`,
      width: PHOTO.width,
      height: PHOTO.height,
      style: { flexShrink: 0 },
    })
  )
);

const png = await new ImageResponse(picture, {
  ...size,
  fonts: [
    { name: 'Mona Wide', data: wide, weight: 800, style: 'normal' },
    { name: 'Mona', data: heavy, weight: 800, style: 'normal' },
  ],
}).arrayBuffer();

// JPEG: a fraction of the PNG's weight, and messaging apps skip heavy images.
const jpeg = await sharp(Buffer.from(png)).jpeg({ quality: 88, mozjpeg: true }).toBuffer();
await writeFile(at('app/opengraph-image.jpg'), jpeg);
await writeFile(
  at('app/opengraph-image.alt.txt'),
  `${IDENTITY.name} (${IDENTITY.handle}), ${IDENTITY.roleLine.replace(/\.$/, '').replace(/^./, (c) => c.toLowerCase())}\n`
);
console.log(`Wrote app/opengraph-image.jpg (${Math.round(jpeg.length / 1024)} KB).`);

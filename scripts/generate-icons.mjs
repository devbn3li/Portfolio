// Regenerates the brand mark files and every site icon from the colours in
// brand/colors.json. Run after changing a colour or the mark:
//   node scripts/generate-icons.mjs
// Uses sharp, which is already installed as part of Next.js (no extra dependency).
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const root = new URL('..', import.meta.url);
const at = (p) => new URL(p, root);

const { fixed: colors } = JSON.parse(await readFile(at('brand/colors.json'), 'utf8'));

// The icon's mark: "بن علي" (bn Ali, son of Ali: the "bn3li" of the handle) in
// square Kufic, the script built from straight strokes on a grid. Read right
// to left, the first word on top:
//   بن   the ب is the tooth at the right with its dot below; the ن is the deep
//        bowl at the left with its dot inside.
//   علي  the ع is the small hook at the right, open to the right; the ل is the
//        upright that rises between the two letters above; the ي turns back
//        under the whole word.
// One character is one cell. Strokes lie on the even rows and columns and the
// gaps between them on the odd ones, so a stroke can be made heavier than a
// gap (STROKE and GAP below).
const MARK = [
  'X.........X',
  'X.........X',
  'X...XXXXXXX',
  'X...X......',
  'X.X.X.X...X',
  'X...X.X....',
  'XXXXX.X.XXX',
  '......X.X..',
  'XXXXXXXXXXX',
  'X..........',
  'XXXXXXXXXXX',
];
const STROKE = 1.5;
const GAP = 1;
// Space around the mark. With these numbers the field is 16 units across.
const MARGIN = 1;
const at0 = (i) => Math.floor(i / 2) * (STROKE + GAP) + (i % 2 ? STROKE : 0);
const size0 = (i) => (i % 2 ? GAP : STROKE);
const UNIT = 160 / (at0(MARK.length - 1) + size0(MARK.length - 1) + MARGIN * 2);
// One rectangle per run of cells in a row, each a hair taller than its row
// so that no seam shows between a row and the one under it.
const mark = (fill) =>
  `<g fill="${fill}">` +
  MARK.map((row, y) =>
    [...row.matchAll(/X+/g)]
      .map((run) => {
        const last = run.index + run[0].length - 1;
        const x = (at0(run.index) + MARGIN) * UNIT;
        const width = (at0(last) + size0(last) - at0(run.index)) * UNIT;
        return (
          `<rect x="${x}" y="${(at0(y) + MARGIN) * UNIT}" ` +
          `width="${width}" height="${size0(y) * UNIT + 0.3}"/>`
        );
      })
      .join('')
  ).join('') +
  '</g>';
const svgFile = (inner) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">${inner}</svg>\n`;

// The app icon: the mark in chalk on a square coal field.
const iconSvg = svgFile(
  `<rect width="160" height="160" fill="${colors.coal}"/>${mark(colors.chalk)}`
);
const svg = Buffer.from(iconSvg);

const png = (size) =>
  sharp(svg, { density: 72 * (size / 160) * 4 })
    .resize(size, size)
    .png()
    .toBuffer();

// Full-bleed variant (a square field in the page colour, no transparent
// corners) for platforms that apply their own mask: the iOS home screen and
// maskable icons.
const fullBleed = async (size, scale = 1) => {
  const inner = Math.round(size * scale);
  return sharp({
    create: { width: size, height: size, channels: 4, background: colors.coal },
  })
    .composite([{ input: await png(inner), gravity: 'centre' }])
    .png()
    .toBuffer();
};

// ICO container holding PNG-encoded 16, 32 and 48px images.
const ico = async (sizes) => {
  const images = await Promise.all(sizes.map(png));
  const header = Buffer.alloc(6);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = 6 + 16 * images.length;
  const entries = images.map((img, i) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(sizes[i], 0);
    e.writeUInt8(sizes[i], 1);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(img.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += img.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...images]);
};

// Brand files: the app icon, and the bare mark for dark and for light grounds.
await writeFile(at('brand/icon.svg'), iconSvg);
await writeFile(at('brand/mark-on-dark.svg'), svgFile(mark(colors.chalk)));
await writeFile(at('brand/mark-on-light.svg'), svgFile(mark(colors.coal)));

await mkdir(at('public/icons/'), { recursive: true });
await writeFile(at('app/icon.svg'), iconSvg);
await writeFile(at('app/favicon.ico'), await ico([16, 32, 48]));
await writeFile(at('app/apple-icon.png'), await fullBleed(180));
await writeFile(at('public/icons/icon-192.png'), await png(192));
await writeFile(at('public/icons/icon-512.png'), await png(512));
await writeFile(at('public/icons/icon-maskable-512.png'), await fullBleed(512, 0.8));

console.log('Brand marks and icons generated from brand/colors.json.');

// Regenerates the brand mark files and every site icon from the colours in
// brand/colors.json. Run after changing a colour or the mark:
//   node scripts/generate-icons.mjs
// Uses sharp, which is already installed as part of Next.js (no extra dependency).
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const root = new URL('..', import.meta.url);
const at = (p) => new URL(p, root);

const { fixed: colors } = JSON.parse(await readFile(at('brand/colors.json'), 'utf8'));

// The icon's mark: M and A as one zigzag, two peaks with a bar across the
// second, cut flat at the top and bottom. Drawn on a 160 by 160 field.
const mark = (stroke) =>
  `<clipPath id="cut"><rect x="14" y="38" width="132" height="84"/></clipPath>` +
  `<g clip-path="url(#cut)" fill="none" stroke="${stroke}" stroke-miterlimit="10">` +
  `<polyline points="10.8,150 52,44 80,116 108,44 149.2,150" stroke-width="22"/>` +
  `<line x1="88" y1="98" x2="128" y2="98" stroke-width="16"/></g>`;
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

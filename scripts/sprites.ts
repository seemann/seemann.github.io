// Writes the static pixel sprites from src/sprites/data.ts as SVG files, and the favicons.
// Run with `npm run sprites` after changing a sprite; the files are committed.
// Plain Node (type stripping), not part of `tsc`, so it needs no Node typings.
import { writeFileSync } from 'node:fs';
import { crc32, deflateSync } from 'node:zlib';
import * as data from '../src/sprites/data.ts';
import { spritePaths } from '../src/sprites/render.ts';
import { placeCat, sceneHeight, sceneWidth, summer, winter } from '../src/sprites/scene.ts';

const files: Record<string, data.Sprite> = {
  cloud: data.cloud,
  star: data.star,
  moon: data.moon,
  iconSun: data.iconSun,
  iconMoon: data.iconMoon,
  iconPause: data.iconPause,
  iconPlay: data.iconPlay,
  flowerYellow: data.flowerYellow,
  flowerPink: data.flowerPink,
  coin: data.coin,
  car: data.car,
  sprout: data.sprout,
  mopsHead: data.mopsHead,
  fish: data.fish,
  fishSmall: data.fishSmall,
  weed: data.weed,
  weedSmall: data.weedSmall,
  starfish: data.starfish,
  anchor: data.anchor,
  bubble: data.bubble,
  bubbleSmall: data.bubbleSmall,
  shell: data.shell,
  dune: data.dune,
};

const svg = (sprite: data.Sprite, viewBox?: string) => {
  const width = Math.max(...sprite.rows.map((row) => row.length));
  const box = viewBox ?? `0 0 ${width} ${sprite.rows.length}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" shape-rendering="crispEdges">${spritePaths(sprite)}</svg>\n`;
};

for (const [name, sprite] of Object.entries(files)) {
  writeFileSync(new URL(`../src/images/${name}.svg`, import.meta.url), svg(sprite));
}
// Mops asleep in the scene: shown in <pixel-mops> until its script takes over.
for (const [name, { backdrop, catX }] of Object.entries({ mopsScene: summer, mopsSceneWinter: winter })) {
  writeFileSync(
    new URL(`../src/images/${name}.svg`, import.meta.url),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${sceneWidth} ${sceneHeight}" shape-rendering="crispEdges">${backdrop}${placeCat('sleep', catX)}</svg>\n`,
  );
}
// Favicons: the 16x13 Mops head in a square, one row down from the top.
const uint32 = (value: number) => {
  const bytes = Buffer.alloc(4);
  bytes.writeUInt32BE(value);
  return bytes;
};
const chunk = (type: string, data: Buffer) => {
  const body = Buffer.concat([Buffer.from(type, 'latin1'), data]);
  return Buffer.concat([uint32(data.length), body, uint32(crc32(body))]);
};
/** A square PNG with a 4-bit palette (up to 15 sprite colors). Without a background it is transparent. */
const png = ({ rows, palette }: data.Sprite, size: number, scale: number, background?: string) => {
  const keys = ['.', ...new Set(rows.join('').replaceAll('.', ''))];
  const colors = keys.map((key) => (key === '.' ? (background ?? '#000000') : palette[key]).slice(1)).join('');
  const margin = (size - 16 * scale) / 2;
  const stride = 1 + size / 2; // filter byte, then two pixels per byte
  const pixels = Buffer.alloc(stride * size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const key = rows[Math.floor((y - margin) / scale) - 1]?.[Math.floor((x - margin) / scale)] ?? '.';
      pixels[y * stride + 1 + (x >> 1)] |= keys.indexOf(key) << (x % 2 ? 0 : 4);
    }
  }
  return Buffer.concat([
    Buffer.from('\x89PNG\r\n\x1a\n', 'latin1'),
    chunk('IHDR', Buffer.concat([uint32(size), uint32(size), Buffer.from([4, 3, 0, 0, 0])])),
    chunk('PLTE', Buffer.from(colors, 'hex')),
    ...(background ? [] : [chunk('tRNS', Buffer.from([0]))]),
    // Uncompressed, so every Node version writes the same bytes and the CI diff stays clean.
    chunk('IDAT', deflateSync(pixels, { level: 0 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
};
/** An ICO file with a single PNG inside. */
const ico = (image: Buffer, size: number) => {
  const header = Buffer.alloc(22);
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(1, 4); // number of images
  header.writeUInt8(size, 6);
  header.writeUInt8(size, 7);
  header.writeUInt16LE(1, 10); // color planes
  header.writeUInt16LE(4, 12); // bits per pixel
  header.writeUInt32LE(image.length, 14);
  header.writeUInt32LE(header.length, 18);
  return Buffer.concat([header, image]);
};
const favicons = {
  'favicon.svg': svg(data.favicon, '0 -1 16 16'),
  'favicon.ico': ico(png(data.favicon, 32, 2), 32),
  // iOS fills transparency with black, so this one gets the sky (theme-color) behind it.
  'apple-touch-icon.png': png(data.favicon, 180, 9, '#5aaee6'),
};
for (const [name, content] of Object.entries(favicons)) {
  writeFileSync(new URL(`../public/${name}`, import.meta.url), content);
}
console.log(`Wrote ${Object.keys(files).length} sprites, the Mops scenes and the favicons.`);

// Writes the static pixel sprites from src/sprites/data.ts as SVG files.
// Run with `npm run sprites` after changing a sprite; the files are committed.
// Plain Node (type stripping), not part of `tsc`, so it needs no Node typings.
import { writeFileSync } from 'node:fs';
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
// The favicon is the Mops head, centered in a square.
writeFileSync(new URL('../public/favicon.svg', import.meta.url), svg(data.mopsHead, '0 -2 17 17'));
console.log(`Wrote ${Object.keys(files).length} sprites, the Mops scenes and the favicon.`);

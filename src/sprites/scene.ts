// The Mops scene in sprite pixels: sunflower (summer) or snowman (winter) left,
// crate right, Mops on the crate. Shared by <pixel-mops> (animated) and
// scripts/sprites.ts (static image shown before the script runs and without
// JavaScript), so both line up exactly.
import { blanket, crate, mops, snowCap, snowman, sunflower, type MopsFrame } from './data.ts';
import { spritePaths } from './render.ts';

export const sceneWidth = 50;
export const sceneHeight = 34;

export interface Scene {
  catX: number;
  backdrop: string;
}

export const summer: Scene = { catX: 13, backdrop: spritePaths(sunflower, 1, 6) + spritePaths(crate, 14, 23) };
// In winter the crate moves right to leave a gap next to the snowman.
export const winter: Scene = {
  catX: 18,
  backdrop:
    spritePaths(snowman, 0, 9) +
    spritePaths(crate, 19, 23) +
    spritePaths(snowCap, 19, 21) +
    spritePaths(blanket, 22, 23),
};

export const placeCat = (frame: MopsFrame, catX: number) =>
  spritePaths(mops[frame], catX, 24 - mops[frame].rows.length);

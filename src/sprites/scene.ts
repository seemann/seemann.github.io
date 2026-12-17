// The Mops scene in sprite pixels: sunflower left, crate right, Mops on the crate.
// Shared by <pixel-mops> (animated) and scripts/sprites.ts (static image shown
// before the script runs and without JavaScript), so both line up exactly.
import { crate, mops, sunflower, type MopsFrame } from './data.ts';
import { spritePaths } from './render.ts';

export const sceneWidth = 50;
export const sceneHeight = 34;
export const catX = 13;
export const backdrop = spritePaths(sunflower, 1, 6) + spritePaths(crate, 14, 23);
export const placeCat = (frame: MopsFrame) => spritePaths(mops[frame], catX, 24 - mops[frame].rows.length);

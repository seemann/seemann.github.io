import * as data from './data';

/** Sprites that <pixel-sprite name="…"> can show. */
export const sprites = {
  cloud: data.cloud,
  star: data.star,
  spark: data.spark,
  moon: data.moon,
  iconSun: data.iconSun,
  iconMoon: data.iconMoon,
  flowerYellow: data.flowerYellow,
  flowerPink: data.flowerPink,
  coin: data.coin,
  car: data.car,
  sprout: data.sprout,
  mopsHead: data.mopsHead,
} satisfies Record<string, data.Sprite>;

export type SpriteName = keyof typeof sprites;

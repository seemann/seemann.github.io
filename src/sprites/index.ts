import * as data from './data';

/** Sprites that <pixel-sprite name="…"> can show. */
export const SPRITES = {
  cloud: data.CLOUD,
  star: data.STAR,
  spark: data.SPARK,
  moon: data.MOON,
  'icon-sun': data.ICON_SUN,
  'icon-moon': data.ICON_MOON,
  'flower-yellow': data.FLOWER_YELLOW,
  'flower-pink': data.FLOWER_PINK,
  coin: data.COIN,
  car: data.CAR,
  sprout: data.SPROUT,
  'mops-head': data.MOPS_HEAD,
} satisfies Record<string, data.Sprite>;

export type SpriteName = keyof typeof SPRITES;

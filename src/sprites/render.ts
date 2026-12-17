import type { Sprite } from './data';

/**
 * Turns a sprite into SVG paths: one path per color, one rectangle per run
 * of equal pixels in a row. Offsets place the sprite inside a larger scene.
 */
export function spritePaths({ rows, palette }: Sprite, dx = 0, dy = 0): string {
  const byColor = new Map<string, string[]>();
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; ) {
      const char = row[x];
      let run = 1;
      while (row[x + run] === char) run++;
      if (char !== '.') {
        const color = palette[char];
        if (!color) throw new Error(`Sprite color "${char}" is missing in the palette`);
        const d = byColor.get(color) ?? [];
        d.push(`M${x + dx} ${y + dy}h${run}v1h-${run}z`);
        byColor.set(color, d);
      }
      x += run;
    }
  });
  return [...byColor].map(([color, d]) => `<path fill="${color}" d="${d.join('')}"/>`).join('');
}

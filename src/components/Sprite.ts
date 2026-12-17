import './Sprite.css';
import { sprites, type SpriteName } from '../sprites';
import { spriteSvg } from '../sprites/render';

/**
 * <pixel-sprite name="cloud" scale="8">
 * Draws a named sprite as crisp SVG. Always decorative: hidden from assistive tech.
 */
export class Sprite extends HTMLElement {
  connectedCallback() {
    const name = this.getAttribute('name') as SpriteName;
    const sprite = sprites[name];
    if (!sprite) throw new Error(`<pixel-sprite>: unknown sprite "${name}"`);
    this.innerHTML = spriteSvg(sprite, Number(this.getAttribute('scale') ?? 1));
  }
}

customElements.define('pixel-sprite', Sprite);

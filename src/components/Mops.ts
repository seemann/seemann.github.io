import './Mops.css';
import { crate, mops, mopsFrames, sunflower, type MopsFrame } from '../sprites/data';
import { spritePaths } from '../sprites/render';

// Scene in sprite pixels: sunflower left, crate right, Mops sitting on the crate.
const sceneWidth = 50;
const sceneHeight = 34;
const scale = 6;
const backdrop = spritePaths(sunflower, 1, 6) + spritePaths(crate, 14, 23);
const catX = 13;
const place = (f: MopsFrame) => spritePaths(mops[f], catX, 24 - mops[f].rows.length);
// Turning around reuses the walk frames, mirrored in place on the crate.
const mirror = (f: MopsFrame) =>
  `<g transform="translate(${2 * catX + mops[f].rows[0].length} 0) scale(-1 1)">${place(f)}</g>`;
const frames = {
  ...Object.fromEntries(mopsFrames.map((f) => [f, place(f)])),
  walk1Back: mirror('walk1'),
  walk2Back: mirror('walk2'),
} as Record<Frame, string>;
type Frame = MopsFrame | 'walk1Back' | 'walk2Back';
const lying: Frame[] = ['loaf', 'drowsy', 'sleep'];

/** Frames with how long to hold each one, in ms. */
type Steps = [Frame, number][];
const dozeOff: Steps = [['loaf', 1000], ['drowsy', 700], ['loaf', 250], ['drowsy', 900], ['sleep', 0]];
const fallAsleep: Steps = [['sit', 1400], ['blink', 150], ['sit', 1100], ['blink', 150], ['sit', 600], ...dozeOff];
// Like cats do before sleeping: get up, turn around once, lie down.
const lieDown: Steps = [
  ['walk1', 260], ['walk2', 260], ['walk1Back', 260], ['walk2Back', 260], ['walk1Back', 260], ['walk2Back', 260],
  ['walk1', 260], ['walk2', 260], ...dozeOff,
];
const wakeUp: Steps = [['drowsy', 400], ['loaf', 500], ['stretch', 1300], ['sit', 700], ['blink', 150], ['sit', 4000], ...lieDown];

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

/**
 * <pixel-mops>: Mops falls asleep after the page loads. Pressing the button
 * while Mops lies wakes Mops up for a stretch; pressing it while Mops is up
 * (or after a while on its own) Mops turns around once and lies down again.
 * With reduced motion there is no animation: the button switches between
 * sitting and sleeping.
 */
export class Mops extends HTMLElement {
  #timers: number[] = [];
  #frame: Frame = 'sleep';
  #button!: HTMLButtonElement;
  #cat!: SVGGElement;
  #zzz!: HTMLElement;

  connectedCallback() {
    this.innerHTML = `
      <button type="button" aria-label="Pixel cat Mops">
        <svg viewBox="0 0 ${sceneWidth} ${sceneHeight}" width="${sceneWidth * scale}" height="${sceneHeight * scale}" shape-rendering="crispEdges" aria-hidden="true" focusable="false">${backdrop}<g></g></svg>
      </button>
      <span class="zzz" aria-hidden="true">z</span>`;
    this.#button = this.querySelector('button')!;
    this.#cat = this.querySelector('g')!;
    this.#zzz = this.querySelector('.zzz')!;
    this.#button.addEventListener('click', this.#wake);
    reducedMotion.addEventListener('change', this.#reset);
    this.#reset();
  }

  disconnectedCallback() {
    this.#stop();
    reducedMotion.removeEventListener('change', this.#reset);
  }

  #reset = () => {
    this.#stop();
    if (reducedMotion.matches) this.#show('sleep');
    else this.#play(fallAsleep);
  };

  #wake = () => {
    if (reducedMotion.matches) {
      this.#show(this.#frame === 'sleep' ? 'sit' : 'sleep');
      return;
    }
    this.#play(lying.includes(this.#frame) ? wakeUp : lieDown);
  };

  #play(steps: Steps) {
    this.#stop();
    let t = 0;
    for (const [frame, ms] of steps) {
      this.#timers.push(window.setTimeout(() => this.#show(frame), t));
      t += ms;
    }
  }

  #stop() {
    this.#timers.forEach(clearTimeout);
    this.#timers = [];
  }

  #show(frame: Frame) {
    this.#frame = frame;
    this.#cat.innerHTML = frames[frame];
    const asleep = frame === 'sleep';
    this.#zzz.hidden = !asleep;
    // Stable name; only the pressed state (awake) changes, so it is not re-announced per frame.
    this.#button.setAttribute('aria-pressed', String(!asleep));
  }
}

customElements.define('pixel-mops', Mops);

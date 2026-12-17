import { CRATE, MOPS, MOPS_FRAMES, SUNFLOWER, type MopsFrame } from '../sprites/data';
import { spritePaths } from '../sprites/render';

// Scene in sprite pixels: sunflower left, crate right, Mops sitting on the crate.
const SCENE_W = 50;
const SCENE_H = 34;
const SCALE = 6;
const BACKDROP = spritePaths(SUNFLOWER, 1, 6) + spritePaths(CRATE, 14, 23);
const FRAMES = Object.fromEntries(
  MOPS_FRAMES.map((f) => [f, spritePaths(MOPS[f], 13, 24 - MOPS[f].rows.length)]),
) as Record<MopsFrame, string>;

/** Frames with how long to hold each one, in ms. */
type Steps = [MopsFrame, number][];
const FALL_ASLEEP: Steps = [
  ['sit', 1400], ['blink', 150], ['sit', 1100], ['blink', 150], ['sit', 600],
  ['loaf', 1000], ['drowsy', 700], ['loaf', 250], ['drowsy', 900], ['sleep', 0],
];
const WAKE_UP: Steps = [['drowsy', 400], ['loaf', 500], ['stretch', 1300], ['sit', 700], ['blink', 150], ['sit', 4000]];

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

/**
 * <mops-cat>: Mops falls asleep after the page loads. Pressing the button
 * wakes Mops up for a stretch, then Mops dozes off again.
 * With reduced motion there is no animation: the button switches between
 * sitting and sleeping.
 */
export class MopsCat extends HTMLElement {
  #timers: number[] = [];
  #frame: MopsFrame = 'sleep';
  #button!: HTMLButtonElement;
  #cat!: SVGGElement;
  #zzz!: HTMLElement;

  connectedCallback() {
    this.innerHTML = `
      <button type="button" class="mops__button">
        <svg class="mops__scene" viewBox="0 0 ${SCENE_W} ${SCENE_H}" width="${SCENE_W * SCALE}" height="${SCENE_H * SCALE}" shape-rendering="crispEdges" aria-hidden="true" focusable="false">${BACKDROP}<g></g></svg>
      </button>
      <span class="mops__zzz" aria-hidden="true">z</span>`;
    this.#button = this.querySelector('button')!;
    this.#cat = this.querySelector('g')!;
    this.#zzz = this.querySelector('.mops__zzz')!;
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
    else this.#play(FALL_ASLEEP);
  };

  #wake = () => {
    if (reducedMotion.matches) {
      this.#show(this.#frame === 'sleep' ? 'sit' : 'sleep');
      return;
    }
    this.#play([...WAKE_UP, ...FALL_ASLEEP]);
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

  #show(frame: MopsFrame) {
    this.#frame = frame;
    this.#cat.innerHTML = FRAMES[frame];
    const asleep = frame === 'sleep';
    this.#zzz.hidden = !asleep;
    this.#button.setAttribute('aria-label', asleep ? 'Pixel cat Mops, asleep. Wake Mops up' : 'Pixel cat Mops, awake. Pet Mops');
  }
}

customElements.define('mops-cat', MopsCat);

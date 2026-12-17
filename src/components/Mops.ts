import './Mops.css';
import { crate, mops, mopsFrames, sunflower, type MopsFrame } from '../sprites/data';
import { spritePaths } from '../sprites/render';

// Scene in sprite pixels: sunflower left, crate right, Mops sitting on the crate.
const sceneWidth = 50;
const sceneHeight = 34;
const scale = 6;
const backdrop = spritePaths(sunflower, 1, 6) + spritePaths(crate, 14, 23);
const frames = Object.fromEntries(
  mopsFrames.map((f) => [f, spritePaths(mops[f], 13, 24 - mops[f].rows.length)]),
) as Record<MopsFrame, string>;

/** Frames with how long to hold each one, in ms. */
type Steps = [MopsFrame, number][];
const fallAsleep: Steps = [
  ['sit', 1400], ['blink', 150], ['sit', 1100], ['blink', 150], ['sit', 600],
  ['loaf', 1000], ['drowsy', 700], ['loaf', 250], ['drowsy', 900], ['sleep', 0],
];
const wakeUp: Steps = [['drowsy', 400], ['loaf', 500], ['stretch', 1300], ['sit', 700], ['blink', 150], ['sit', 4000]];

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

/**
 * <pixel-mops>: Mops falls asleep after the page loads. Pressing the button
 * wakes Mops up for a stretch, then Mops dozes off again.
 * With reduced motion there is no animation: the button switches between
 * sitting and sleeping.
 */
export class Mops extends HTMLElement {
  #timers: number[] = [];
  #frame: MopsFrame = 'sleep';
  #button!: HTMLButtonElement;
  #cat!: SVGGElement;
  #zzz!: HTMLElement;

  connectedCallback() {
    this.innerHTML = `
      <button type="button">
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
    this.#play([...wakeUp, ...fallAsleep]);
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
    this.#cat.innerHTML = frames[frame];
    const asleep = frame === 'sleep';
    this.#zzz.hidden = !asleep;
    this.#button.setAttribute('aria-label', asleep ? 'Pixel cat Mops, asleep. Wake Mops up' : 'Pixel cat Mops, awake. Pet Mops');
  }
}

customElements.define('pixel-mops', Mops);

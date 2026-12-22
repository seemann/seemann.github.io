import './Motion.css';

/**
 * <pixel-motion> wraps a <button>. Pauses and resumes all animations by setting
 * data-motion on <html> (WCAG 2.2.2) and remembers the choice for every page.
 * Mops is animated by script, so it listens to "motionchange" on the document.
 */
const storageKey = 'motion';
const { dataset } = document.documentElement;

declare global {
  /** From public/theme.js: sets data-motion from the stored choice. */
  function applyMotion(): void;
}

export class Motion extends HTMLElement {
  #button!: HTMLButtonElement;

  connectedCallback() {
    this.#button = this.querySelector('button')!;
    this.#button.addEventListener('click', this.#toggle);
    // The choice may change in another tab, or on a later page before the
    // back button brings this one back from the browser's memory.
    window.addEventListener('storage', this.#sync);
    window.addEventListener('pageshow', this.#sync);
    this.#render();
  }

  disconnectedCallback() {
    this.#button.removeEventListener('click', this.#toggle);
    window.removeEventListener('storage', this.#sync);
    window.removeEventListener('pageshow', this.#sync);
  }

  #toggle = () => {
    const paused = dataset.motion !== 'paused';
    if (paused) dataset.motion = 'paused';
    else delete dataset.motion;
    try {
      if (paused) localStorage.setItem(storageKey, 'paused');
      else localStorage.removeItem(storageKey);
    } catch {
      // Storage can be blocked; the button still works for this page.
    }
    this.#changed();
  };

  #sync = () => {
    const before = dataset.motion;
    applyMotion();
    if (dataset.motion !== before) this.#changed();
  };

  #changed() {
    this.#render();
    document.dispatchEvent(new Event('motionchange'));
  }

  #render() {
    this.#button.setAttribute('aria-pressed', String(dataset.motion === 'paused'));
  }
}

customElements.define('pixel-motion', Motion);

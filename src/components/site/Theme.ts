/**
 * <pixel-theme> wraps a <button>. Switches between day and night by setting
 * data-theme on <html> and remembers the choice. Without a stored choice the
 * page follows the system setting (see theme.css).
 */
const storageKey = 'theme';

declare global {
  /** From public/theme.js: sets data-theme and the browser bar color. */
  function applyTheme(theme: 'day' | 'night'): void;
}
const systemNight = matchMedia('(prefers-color-scheme: dark)');

export class Theme extends HTMLElement {
  #button!: HTMLButtonElement;

  connectedCallback() {
    this.#button = this.querySelector('button')!;
    this.#button.addEventListener('click', this.#toggle);
    systemNight.addEventListener('change', this.#render);
    // theme.js listens to these first and has already applied the stored choice.
    window.addEventListener('storage', this.#render);
    window.addEventListener('pageshow', this.#render);
    this.#render();
  }

  disconnectedCallback() {
    this.#button.removeEventListener('click', this.#toggle);
    systemNight.removeEventListener('change', this.#render);
    window.removeEventListener('storage', this.#render);
    window.removeEventListener('pageshow', this.#render);
  }

  #isNight = () => {
    // theme.js and #toggle only ever set 'day' or 'night'.
    const chosen = document.documentElement.dataset.theme;
    return chosen ? chosen === 'night' : systemNight.matches;
  };

  #toggle = () => {
    const theme = this.#isNight() ? 'day' : 'night';
    applyTheme(theme);
    try {
      localStorage.setItem(storageKey, theme);
    } catch {
      // Storage can be blocked; the toggle still works for this visit.
    }
    this.#render();
  };

  #render = () => {
    this.#button.setAttribute('aria-pressed', String(this.#isNight()));
  };
}

customElements.define('pixel-theme', Theme);

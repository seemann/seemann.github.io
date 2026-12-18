import './Theme.css';
/**
 * <pixel-theme> wraps a <button>. Switches between day and night by setting
 * data-theme on <html> and remembers the choice. Without a stored choice the
 * page follows the system setting (see theme.css).
 */
const storageKey = 'theme';
const systemNight = matchMedia('(prefers-color-scheme: dark)');

export class Theme extends HTMLElement {
  #button!: HTMLButtonElement;
  #state!: HTMLElement;

  connectedCallback() {
    this.#button = this.querySelector('button')!;
    this.#state = this.querySelector('[data-state]')!;
    this.#button.addEventListener('click', this.#toggle);
    systemNight.addEventListener('change', this.#render);
    this.#render();
  }

  disconnectedCallback() {
    this.#button.removeEventListener('click', this.#toggle);
    systemNight.removeEventListener('change', this.#render);
  }

  #isNight = () => {
    // theme.js and #toggle only ever set 'day' or 'night'.
    const chosen = document.documentElement.dataset.theme;
    return chosen ? chosen === 'night' : systemNight.matches;
  };

  #toggle = () => {
    const theme = this.#isNight() ? 'day' : 'night';
    document.documentElement.dataset.theme = theme;
    // Browser bar color, as in theme.js: the top of the sky by day and by night.
    for (const meta of document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')) {
      meta.content = theme === 'night' ? '#14182a' : '#5aaee6';
    }
    // Safari 26 ignores theme-color and reads the bar color from the page only
    // when it scrolls, so scroll 1px away and back over two frames.
    const y = scrollY;
    requestAnimationFrame(() => {
      scrollTo({ top: y > 0 ? y - 1 : y + 1, behavior: 'instant' });
      requestAnimationFrame(() => scrollTo({ top: y, behavior: 'instant' }));
    });
    try {
      localStorage.setItem(storageKey, theme);
    } catch {
      // Storage can be blocked; the toggle still works for this visit.
    }
    this.#render();
  };

  #render = () => {
    const night = this.#isNight();
    this.#button.setAttribute('aria-pressed', String(night));
    this.#state.textContent = night ? 'on' : 'off';
  };
}

customElements.define('pixel-theme', Theme);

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
    // Experiment: Safari 26 ignores theme-color and keeps the bar color it read
    // on load, but re-reads it for fixed elements at the edges. Show one briefly.
    const probe = document.createElement('div');
    probe.style.cssText = 'position:fixed;inset:0 0 auto;height:2px;background:var(--skyTop);pointer-events:none';
    document.body.append(probe);
    setTimeout(() => probe.remove(), 600);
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

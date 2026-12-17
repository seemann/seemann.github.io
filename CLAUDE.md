# CLAUDE.md

Instructions for Claude when working in this repository.

## Project context

- Personal one-page website for **manuelseemann.de**, hosted on **GitHub Pages**
  from this repository (`public/CNAME` points to `www.manuelseemann.de`; do not remove it).
- Purpose: a short introduction, career history and a list of projects.
- Owner: Manuel Seemann, a senior frontend developer. Code and design must look
  professional and well-crafted, but stay simple. Avoid unnecessary complexity,
  dependencies or tooling.

## Working agreements

- **Design is decided together with Manuel.** Do not choose layout, colors,
  typography or visual style on your own. Propose options and ask before
  implementing design decisions.
- **Clients:** name only the industry (e.g. automotive, finance, telco, energy),
  never client or brand names.
- **Contact data:** never use employer or work email addresses on the site.
- **Accessibility:** meet WCAG 2.2 AA. Use semantic HTML, full keyboard
  navigation with visible focus, and a contrast ratio of at least 4.5:1 for text.
  Accessibility is one of Manuel's core skills, so the site must be exemplary here.
- Write code, comments and commit messages in English.

## Stack and commands

- Vite + vanilla TypeScript + native web components. No framework, no CSS
  preprocessor. Keep dev dependencies to Vite, TypeScript and Playwright with axe.
- `npm run dev` (dev server), `npm run build` (`tsc` + build into `dist/`),
  `npm test` (Playwright: axe on every page in both themes, page without
  JS, no layout shift while loading, focus style, night mode toggle, Mops, skip link).
- `.github/workflows/deploy.yml` builds and tests every PR and deploys `dist/`
  to GitHub Pages on push to `master`.

## Naming

- camelCase everywhere: files, CSS classes, custom properties (`--colorMeadow700`,
  `--textMuted`), ids, sprite names, TS constants. Class files in PascalCase.
- No `-`, `_` or `.` to join words. CSS stays simple and flat: no BEM.
- Exceptions only where the platform or a tool requires them: custom element
  tags (`pixel-` prefix), `data-*`/`aria-*` attributes, `<meta name>` values,
  file extensions, `vite.config.ts`, `playwright.config.ts`, `package-lock.json`.

## Structure

- `index.html`: all content as semantic HTML. The page must stay readable
  without JavaScript; JS only adds extras (night mode toggle, Mops).
- `components.html`: mini style guide showing every component by day and night.
- `imprint.html`, `privacy.html`: legal notice (§ 5 DDG) and privacy policy, required for a German site.
- `404.html`: served by GitHub Pages for unknown paths, with a sleeping Mops.
- `public/theme.js`: tiny blocking script in `<head>` of every page that applies
  the stored night mode choice before first paint. Shared file, no inline copies.
- `public/robots.txt`, `public/sitemap.xml`: crawl hints. Only the start page is listed;
  the legal pages are `noindex`. `index.html` has a canonical link and JSON-LD (`Person`).
- `public/og.png`: social preview (1200×630), a screenshot of the day hero.
  Retake it by hand when the hero changes.
- `src/fonts/`: self-hosted WOFF2, preloaded in `<head>`. Subset once with fonttools
  (not a dependency) to Latin, weights 400–700, without JetBrains Mono's code
  ligatures (`calt`). To add characters, subset again from the upstream fonts:
  `fonttools varLib.instancer <font> wght=400:700`, then `pyftsubset` with
  `--unicodes=U+0020-007E,U+00A0-00FF,U+0131,U+0152-0153,U+2013-2014,U+2018-201E,U+2022,U+2026,U+20AC,U+2190-2193,U+2122`,
  `--layout-features=ccmp,locl,mark,mkmk` (Pixelify Sans: add `liga,kern`) and `--flavor=woff2`.
- `src/styles/`: cascade layers `tokens, theme, base, layout, components, utilities`
  (order set in `main.css`). Every page links `main.css` in `<head>`, not via
  JS, so the dev server shows no flash of unstyled content.
  - `tokens.css`: raw values (`--colorMeadow700`, spacing, fonts).
  - `theme.css`: semantic tokens (`--accent`, `--frame`, `--surface`, ...) via
    `light-dark()`. Day/night follows the system; `data-theme="day|night"` on
    any element overrides it. Components use only semantic tokens.
  - `components/*.css`: one file per component, flat class names on plain
    HTML (`.button`, `.panel`, `.card`, `.tag`, `.timeline`, `.prose`). Variants are
    extra classes (`.button.small`, `.tag.finance`), not BEM modifiers.
  - `utilities.css`: single-purpose classes (`.muted`, `.accent`, `.small`,
    `.tiny`, `.strong`, `.visuallyHidden`) in the last layer.
- `src/components/`: web components only where JS is needed, one class per
  file named like the class: `Mops.ts` (`<pixel-mops>`), `Theme.ts`
  (`<pixel-theme>`).
  Each has its CSS next to it (`Mops.css`), imported by the TS file and
  wrapped in `@layer components` itself. Vite still bundles all CSS into one
  file linked in `<head>`.
- `src/sprites/`: pixel art as character grids plus palettes (`data.ts`);
  `render.ts` turns them into SVG paths. `<pixel-mops>` renders its frames
  from it at runtime (scene layout in `scene.ts`). Until its script runs, and
  without JS, it shows `src/images/mopsScene.svg` at the same size, so nothing shifts. Static sprites are SVG files in `src/images/`, written
  by `npm run sprites` (`scripts/sprites.ts`, also writes the favicon) and
  committed; CI fails if they are out of date. Single-color ones are CSS masks colored by theme tokens
  (clouds, stars, moon, night mode icons); multi-color ones are `<img alt="">`.
- Anything that moves must respect `prefers-reduced-motion`.

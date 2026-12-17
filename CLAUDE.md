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
  `npm test` (Playwright: axe on both themes, night mode toggle, Mops, skip link).
- `.github/workflows/deploy.yml` builds and tests every PR and deploys `dist/`
  to GitHub Pages on push to `master`.

## Structure

- `index.html`: all content as semantic HTML. The page must stay readable
  without JavaScript; JS only adds extras (night mode toggle, Mops animation,
  pixel sprites).
- `components.html`: mini style guide showing every component by day and night.
- `src/styles/`: cascade layers `tokens, theme, base, layout, components`
  (order set in `main.css`).
  - `tokens.css`: raw values (`--color-meadow-700`, spacing, fonts).
  - `theme.css`: semantic tokens (`--accent`, `--frame`, `--surface`, ...) via
    `light-dark()`. Day/night follows the system; `data-theme="day|night"` on
    any element overrides it. Components use only semantic tokens.
  - `components/*.css`: one file per component, BEM-style classes on plain HTML
    (`.btn`, `.panel`, `.card`, `.tag`, `.timeline`, ...).
- `src/components/`: web components only where JS is needed:
  `<pixel-sprite>`, `<mops-cat>`, `<theme-toggle>`.
- `src/sprites/`: pixel art as character grids plus palettes; `render.ts`
  turns them into SVG paths. Register a sprite in `index.ts` to use it as
  `<pixel-sprite name="...">`.
- Anything that moves must respect `prefers-reduced-motion`.

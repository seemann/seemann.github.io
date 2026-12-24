# AGENTS.md

Instructions for AI agents (Claude Code, Cursor, Copilot, Codex, …) working in
this repository. `CLAUDE.md` only imports this file, so edit this one.
Why things are the way they are: [`docs/context/decisions.md`](docs/context/decisions.md).

## Project context

- Personal one-page website for **manuelseemann.de** on **GitHub Pages**
  (`public/CNAME` points to `www.manuelseemann.de`; do not remove it).
- Owner: Manuel Seemann. Code and design must look professional and well-crafted, but
  stay simple. Avoid unnecessary complexity, dependencies or tooling.

## Working agreements

- **Design is decided together with the site owner.** Do not choose layout,
  colors, typography or visual style on your own. Propose options and ask before
  implementing design decisions. Code, tests and fixes that keep the current
  design need no approval.
- **Clients:** name only the industry (e.g. automotive, finance), never client or brand names.
- **Contact data:** never use employer or work email addresses on the site.
- **Accessibility:** WCAG 2.2 AA is the minimum. Semantic HTML, full keyboard
  navigation with visible focus, contrast of at least 4.5:1 for text. The
  site must be exemplary here.
- Code, comments and commit messages in English.
- **Public texts are written for strangers.** This covers docs, comments, commits, pull
  requests and labels. State the rule or the reason, nothing about the people behind it:
  - Write "the site owner", not the name, and not who did what in the process.
  - Leave out accounts, subscriptions, payment, and how a check could be bypassed. Raise
    such points with the site owner directly.
  - No praise and no self-criticism.
- **If a rule here blocks the task,** do not work around it silently: say which
  rule and why, and ask. If you change a rule or a decision, update this file or
  `docs/context/decisions.md` in the same change.

## Stack and commands

- Astro + vanilla TypeScript + native web components. Astro only builds static HTML:
  no UI framework, no `client:*` directives, no integrations, no CSS preprocessor.
  Dev dependencies stay Astro, TypeScript with Astro's content mapper (type checks
  `.astro` files) and Playwright with axe.
- `npm run dev`, `npm run build` (`tsc` + `dist/`), `npm test` (Playwright: axe on
  every page in both themes, page without JS, layout shift, focus, Mops, night mode)
  in Chromium, Firefox and WebKit. Missing browsers: `npx playwright install --with-deps`.
- `.github/workflows/ci.yml` builds and tests every PR; `deploy.yml` runs it on
  push to `master` and then deploys `dist/`. `review.yml` has a fresh agent review every PR.

## Naming

- camelCase everywhere: files, CSS classes, custom properties (`--colorMeadow700`),
  ids, sprite names, TS constants. Class files, components and layouts in PascalCase.
- No `-`, `_` or `.` to join words. CSS stays flat: no BEM, variants are extra
  classes (`.button.small`).
- Exceptions only where the platform or a tool requires them: custom element tags
  (`pixel-` prefix), `data-*`/`aria-*`, `<meta name>` values, file extensions,
  `astro.config.ts`, `playwright.config.ts`, `package-lock.json`, `apple-touch-icon.png`.

## Rules for the code

- **All content is semantic HTML** and the page stays readable without JavaScript.
  JS only adds extras (night mode toggle, pause button, Mops). Nothing may shift when it loads.
- **Pages** are `src/pages/*.astro`, one file per URL. Each uses `src/layouts/Page.astro`
  (head, styles) or `Subpage.astro` (a text page). Markup that repeats becomes an
  `.astro` component in `src/components/`, adjusted by props.
- **Images** from `src/images/` go through `<Sprite name="fish" … />`.
- **Lists** (`ul`, `ol`) are for real lists, such as the navigation, the career or the
  tools. Components side by side, such as cards or buttons, are not a list.
- **CSS** lives in `src/styles/` in layers `tokens, theme, base, layout, components,
  utilities`. `Page.astro` sets their order at the top of `<head>` and imports `main.css`.
  `tokens.css` holds raw values, `theme.css` holds meaning (`--accent`, `--frame`)
  via `light-dark()`. **Components use only semantic tokens.** One file per
  component in `components/`, flat classes on plain HTML.
  A component never knows where it stands: a region that needs other colors
  overrides its tokens (`.sea` sets `--chip`), background and text color together.
- **No collapsing margins.** Space elements with `margin-block-end` (or `gap`),
  so that no margin meets a neighbor's or a parent's margin.
- **Web components** only where JS is needed (`Mops.ts`, `Motion.ts`, `Theme.ts`), one class per
  file. The `.astro` file of the same name holds the static HTML and loads script and CSS;
  the CSS is scoped to the element and wrapped in `@layer components`.
- **Sprites** are character grids in `src/sprites/data.ts`. `npm run sprites` writes
  the static SVGs in `src/images/` and the favicons in `public/` (SVG, ICO, Apple touch
  icon) from their own 16-pixel grid `favicon`; commit the result, CI fails if
  it is out of date. Mops itself is drawn at runtime from the same grids;
  `src/sprites/scene.ts` places the scene for both, so they line up.
- Anything that moves must respect `prefers-reduced-motion` and stop when the pause
  button sets `data-motion="paused"` on `<html>`. Every page has that button.
- `public/theme.js` applies the stored night mode, the pause choice and the season
  before first paint; it is shared, never inline. Winter is December to February;
  `?season=winter` or `?season=summer` overrides the date for previews and tests.
- `public/og.png` is a screenshot of the hero: retake it by hand when the hero
  changes. Every page except the home page is `noindex`; keep `robots.txt` and
  `sitemap.xml` in line (a test checks it).

## From task to merge

1. **Before you start:** ask everything you need to know, in one go. For a large task,
   agree on a plan first.
2. **Pull request:** open it as a draft. When it is done (see below), give it one label
   while it is still a draft, then mark it ready. That starts the review, and so does every
   push or added label from then on, so finish and test the work first:
   - `automerge`: fixes, tests, cleanup and small changes that leave the look and the
     texts of the site as they are.
   - `needs review`: everything else, always for design, visible texts, dependencies,
     workflows, settings and rules (`AGENTS.md`, `decisions.md`), large tasks, and
     whenever you are unsure. Say in the description what the site owner
     should look at.
   The review job fails if an `automerge` pull request touches `.github/`, `.claude/`,
   `docs/context/`, `AGENTS.md`, `CLAUDE.md`, `package.json` or `package-lock.json`.
   To switch labels, remove the old one before you add the new one.
3. **Review:** fix what the reviewer finds, or reply to the comment why not and rerun the
   review. Resolve a comment once it is settled. After three rounds with blocking
   findings, stop, switch the label to `needs review` and ask the site owner.
4. **Merge:** with `automerge` and only after the review of the last commit is green, turn on
   GitHub's auto-merge (squash). GitHub refuses that once all checks are green; then
   squash-merge directly. Never merge past a red or missing check. With
   `needs review`, the site owner merges. Every merge goes live at once.

Only the site owner clears `needs review`. When a check is red, fix the cause.
Never weaken a test or the review just to turn it green. If the test itself
is wrong, correct it, explain why in the PR and label it `needs review`.

## Commits and pull requests

- Commits an agent makes for the site owner: author and committer
  Manuel Seemann <265428+seemann@users.noreply.github.com>, never the agent's
  identity. Contributions from other people keep their own authors.
- No agent attribution: no `Co-Authored-By`, `Assisted-by` or similar trailers,
  session links or "Generated with …" lines in commits. CI fails a pull request that
  has one; human co-authors are fine. In PR descriptions such a line may stay.
- Branch names without a tool prefix such as `claude/`.

## Recipes

- **New CSS component:** `src/styles/components/<name>.css`, import it in
  `main.css` with `layer(components)`, add it to `src/pages/components.astro`, on its own and not inside another component. Scenes (`.sky`,
  `.sea`) are parts of a page, not building blocks: they get no entry there.
- **New page:** `src/pages/<name>.astro` with the layout `Subpage`, or with `Page` and
  `<Motion />`. Add it to `subpages` in `tests/site.ts` (axe and `noindex` checks). Pages are
  `noindex` by default. To have one indexed, ask the site owner, then set `indexed` on
  `Page`, list it in `sitemap.xml` and in the expected list of the "search engine files" test.
- **Sprite change:** edit `src/sprites/data.ts`, run `npm run sprites`, commit the
  generated SVGs.
- **Hero change:** tell the site owner that `public/og.png` needs a new screenshot.

## Done means

- The change does what was asked, and new behavior has a test.
- `npm test` passes. If only Markdown files change, leave it to CI.
- Visible changes were checked in the browser, by day and night, on mobile and desktop.
- Generated sprites are committed, and `components.astro` shows any changed component.
- This file and `docs/context/decisions.md` are updated if the change affects a rule or decision.
- The final message is short: the result with a link to the pull request, what the site
  owner should check or decide, the `npm test` summary if it ran (otherwise why not), and
  anything that was not checked. For visible changes, add screenshots by day and night, on
  mobile and desktop.

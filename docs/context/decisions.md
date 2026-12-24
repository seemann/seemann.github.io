# Decisions

Why the site is built the way it is, newest last. The rules themselves are in
[`AGENTS.md`](../../AGENTS.md); this file keeps the reasons, so agents and people can
judge new cases instead of guessing. One entry per decision; when a decision
changes, edit its entry and say what it replaced.

Each entry has a **Why:**, and a **Trade-off:** where the decision costs
something.

## Astro builds static HTML, native web components do the rest

**Why:** Head, footer and pause button stood in every page as copies that had to be kept in
sync by hand. Astro turns them into components and still ships plain HTML and CSS. The
content must be complete without JavaScript; only the night mode toggle, the pause button
and Mops need script, so they stay native web components, and no UI framework is added.
This replaced plain HTML files built with Vite (#3).
**Trade-off:** About four times as many packages to install. `astro check` does not support
TypeScript 7 yet, so `tsc` checks `.astro` files with Astro's content mapper, which is
still experimental and needs `--runExternalCode`. It is set up in `tsconfig.build.json` and not in
`tsconfig.json`, because Oxlint reads that one and cannot run it.

## Naming: camelCase everywhere

**Why:** One naming style across CSS and code, so names can be searched and
reused without translating between conventions.
**Trade-off:** kebab-case is the CSS norm. `data-*` attributes stay kebab-case,
as HTML requires.

## CSS: flat, no BEM

**Why:** Astro scopes the CSS of each component, and cascade layers settle the order. BEM's long names would add noise to a small site.

## Two token levels with `light-dark()`

**Why:** `tokens.css` holds raw values and `theme.css` gives them meaning for day
and night, so components never pick a color per theme.
**Trade-off:** The semantic tokens are declared again on every `[data-theme]`
element, because browsers resolve `light-dark()` where the custom property is
declared, not where it is used.

## `public/theme.js` runs before first paint

**Why:** Applying the stored night mode, the pause choice and the season before
the first paint avoids a flash of the wrong theme. It is a shared file, not inline: one source
for every page, `Theme.ts` (`applyTheme`) and `Motion.ts` (`applyMotion`), cached across pages, and
compatible with a CSP without `unsafe-inline`.
**Trade-off:** One small render-blocking request.

## Sprites are character grids, generated SVGs are committed

**Why:** One source in `src/sprites/data.ts` feeds both the static SVGs and Mops,
who is drawn at runtime. The static scene shows Mops asleep, so the page is
complete without JavaScript.
**Trade-off:** Generated files live in the repo. CI regenerates them and fails on
a diff, so they never drift from the grids.

## Winter theme from December to February (#6)

**Why:** The season follows the date; `?season=winter` or `?season=summer`
overrides it so the theme can be previewed and tested on any day.

## The day theme uses `color-scheme: only light` (#7)

**Why:** Plain `light` does not stop Safari's adaptive dark mode from darkening
the chosen day theme when the system is dark; `only light` does.

## CI and deploy are separate workflows (#9)

**Why:** `ci.yml` builds and tests every pull request; `deploy.yml` calls it on
`master` and then deploys. That way pull requests show no skipped deploy job.

## No agent attribution in commits (#12)

**Why:** Agent use is visible from `AGENTS.md` in the repo. The site owner
answers for every commit, whoever wrote it, so per-commit attribution adds nothing. CI checks only for agent attribution, not for authors, so other people
can still contribute.
Pull request descriptions are not covered: some tools add their line on every edit, and
squash merges take only the title, so it never reaches the history.
**Trade-off:** It is not visible in the history which commits an agent helped with.

## Buttons slide a key instead of underlining

**Why:** Buttons share the look of the night mode switch: a raised key in a
sunken groove. Hover and focus slide the key and turn the groove green, which
is easier to notice than an underline. Focus still shows the pixel cursor.
**Trade-off:** Every button needs a `.key` element around its label.

## A pause button on every page

**Why:** WCAG 2.2.2 asks for a way to stop motion that starts by itself and runs
for more than five seconds. `prefers-reduced-motion` alone only helps people who
know that setting. With that setting the button is hidden, as nothing moves.
The choice is stored and applies to all pages, so nobody has to pause twice.
**Trade-off:** One more value in local storage, named in the privacy policy.

## Three favicon files with their own grid

**Why:** Browsers use the SVG. `favicon.ico` serves Safari before version 26 and tools
that request that path directly, `apple-touch-icon.png` serves the iOS home screen.
No manifest, as the site is not an installable app. The logo's head is 17 pixels
wide, which gives uneven pixels at 16 and 32 px, so the favicons use a 16-pixel version.
**Trade-off:** A change to the head has to be made in both grids.

## Every page opts out of Dark Reader with `darkreader-lock`

**Why:** Firefox for iOS showed both themes in wrong colors with its website dark
mode on. The colors match what the Dark Reader library does to the page: it
rewrites them by script, so `color-scheme: only light` does not stop it. The site
has its own night mode, and Dark Reader leaves pages with this meta tag alone.
**Trade-off:** People who use Dark Reader elsewhere, such as the desktop
extension, get the site's own themes too.

## The about section is a sea

**Why:** Work and Career are parchment panels, so About stands apart as a band
across the page. The water plays on the name Seemann (German for sailor). A bank
of earth joins it to the meadow above, and by day the sand of the seabed has the page color,
so the next section continues on it.
**Trade-off:** Eleven more color tokens, ten more sprites and a taller section.

## Fish cross the sea, bubbles rise

**Why:** They move like the clouds in the sky, so both scenes belong together, and
slowly enough not to distract from the text. Fish stay below the text, bubbles
beside or below it. They stop with the pause button, with reduced motion and
without JavaScript, like the sky.

## A fresh agent reviews every pull request, small ones merge by themselves

**Why:** Reviews found bugs that all tests had missed, such as an invisible focus and
blurred fish. A new session does not share the author's assumptions. It runs as a
GitHub Action, so it works the same for cloud and local sessions. Its job is red while
blocking findings are open, so it can be a required check. Design, texts and rules stay
with the site owner, and a script keeps `automerge` off workflows, rules and dependencies.
Only what harms visitors, breaks a working agreement or leaves tests or docs wrong is blocking.
Small things and bugs from before the pull request are notes, so they do not cost another round.
**Trade-off:** Each review costs usage and takes about a minute. A merge goes live at once.
A note can reach `master` unfixed.

## Tests run in three browsers

**Why:** Some bugs showed only in Safari (#7) or Firefox for iOS, and only Chromium was
tested. WebKit in Playwright is close to Safari, but does not replace a real iPhone.
Layout shift is measured in Chromium only, as the other two do not report it.
**Trade-off:** `npm test` takes about three times as long.

## Browser support follows Baseline Widely available

**Why:** A feature is "Widely available" once all major browsers have had it for 30 months. That is
a shared standard, and it moves on by itself: `astro.config.ts` takes the versions for the day of
the build from `baseline-browser-mapping`, the package of the group that defines Baseline. In
December 2026 these are Chrome and Edge 125, Firefox 127 and Safari 17.5. Features that are Widely
available need no fallback. This replaced a fixed list that started with `light-dark()`; Chrome and
Edge 123 and 124 were on it, but did not know `round()`, so the fish stayed at the edge.
**Trade-off:** One more dev dependency, and the same commit can build slightly different CSS and
JavaScript on a later day. Devices that stop at iOS 16, such as the iPhone 8 and X, show the page
without its colors.

## The order of the cascade layers stands first in `<head>`

**Why:** Astro writes small CSS files into the HTML, even before `main.css`. The first
mention of a layer sets its rank, so that would put `components` below `base`. No other test
notices the missing spacing, so one checks the order on every page.

## Cards and buttons side by side are not a list

**Why:** A list is content that is a list. Every card has its own heading, which is how
people with a screen reader find it.
**Trade-off:** Screen readers no longer announce the number of projects.

## Building blocks and parts of the site are separate components

**Why:** A building block that knows its content fits only one place. `Card` is only the
frame, so projects, career and legal texts share it, and each decides what goes inside. Props
are the only way to adjust a component: with CSS from outside, the winner depended on the
order in which Astro wrote the styles, which differed from page to page.
**Trade-off:** More files, and a new option needs a prop.

## CSS lives in its component

**Why:** Markup and CSS that change together are in one file, and Astro limits the CSS to that
file, so a change cannot reach other components. Only what applies everywhere stays in
`src/styles/`. This replaced one global CSS file per component and `layout.css` for the page regions.
**Trade-off:** Elements that a script creates and states set on `<html>` need `:global()`.

## Oxlint, Stylelint and Prettier check the code

**Why:** `tsc` finds wrong types, but nothing noticed a mistyped CSS property, an unknown token
or a CSS feature that is not yet Widely available. Prettier settles the format, so no review has to.
Oxlint instead of ESLint, because typescript-eslint does not support TypeScript 7 yet. It also finds
a missing `await`, which can let a test pass that checks nothing.
Astro's `compressHTML` stays at its default, which Prettier's plugin expects too: line breaks do not
count as spaces, so tags can be put on their own lines. This replaced `compressHTML: false`.
**Trade-off:** Nine more dev dependencies. The content of `src/sprites/data.ts` is not formatted,
as it is drawn by hand. Stylelint gives up on checking the value of the longest background and prints
`[csstree-match] BREAK`; that is not an error.

## Dependabot brings all updates in one pull request a month

**Why:** The supported browsers follow the installed `baseline-browser-mapping` data, so without updates
the limit in `astro.config.ts` falls behind. One pull request for packages and GitHub Actions
together means one check and one merge. The agent review skips it: lint, build and tests in three browsers
say more about an update than its version numbers. The site owner merges.
**Trade-off:** If one update breaks something, the others wait until it is fixed or left out.

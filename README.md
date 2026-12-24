# manuelseemann.de

My personal website: a short introduction, my career and a few projects.

Built with [Astro](https://astro.build), vanilla TypeScript and a few native web components.
Deployed to GitHub Pages by the workflow in `.github/workflows/deploy.yml`.

```sh
npm install
npm run dev      # local dev server
npm run build    # type check and build into dist/
npm run lint     # Oxlint, Stylelint and Prettier
npm run format   # format all files
npm test         # Playwright: axe accessibility checks and key interactions
                 # (once before: npx playwright install)
```

The building blocks are shown by day and by night on [/components.html](https://www.manuelseemann.de/components.html).

Fonts: [Pixelify Sans](https://github.com/eifetx/Pixelify-Sans) and
[JetBrains Mono](https://github.com/JetBrains/JetBrainsMono), both under the SIL Open Font License.

## Fonts

Self-hosted WOFF2 in `src/fonts/`, subset to Latin, weights 400 to 700, without
JetBrains Mono's code ligatures. To add characters, subset again from the upstream
fonts with fonttools (not a dependency of this repo):

```sh
fonttools varLib.instancer <font> wght=400:700
pyftsubset <font> --flavor=woff2 \
  --unicodes=U+0020-007E,U+00A0-00FF,U+0131,U+0152-0153,U+2013-2014,U+2018-201E,U+2022,U+2026,U+20AC,U+2190-2193,U+2122 \
  --layout-features=ccmp,locl,mark,mkmk   # Pixelify Sans: add liga,kern
```

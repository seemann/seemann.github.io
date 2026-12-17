# manuelseemann.de

My personal website: a short introduction, my career and a few projects.

Built with [Vite](https://vite.dev), vanilla TypeScript and a few native web components.
Deployed to GitHub Pages by the workflow in `.github/workflows/deploy.yml`.

```sh
npm install
npm run dev      # local dev server
npm run build    # type check and build into dist/
npm test         # Playwright: axe accessibility checks and key interactions
```

The building blocks are shown by day and by night on [/components.html](https://www.manuelseemann.de/components.html).

Fonts: [Pixelify Sans](https://github.com/eifetx/Pixelify-Sans) and
[JetBrains Mono](https://github.com/JetBrains/JetBrainsMono), both under the SIL Open Font License
(see `src/fonts/`).

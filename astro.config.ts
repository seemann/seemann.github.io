import { defineConfig } from 'astro/config';

// The browsers of Vite's default target, spelled out: Astro would build the CSS for newer ones.
const browsers = ['chrome111', 'edge111', 'firefox114', 'safari16.4'];

export default defineConfig({
  build: { format: 'file' }, // imprint.astro becomes /imprint.html
  compressHTML: false, // keeps the spaces between inline elements
  devToolbar: { enabled: false },
  vite: { build: { target: browsers, cssTarget: browsers } },
});

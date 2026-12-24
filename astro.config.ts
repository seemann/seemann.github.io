import { defineConfig } from 'astro/config';

// The oldest browsers the site supports: the first versions with light-dark().
const browsers = ['chrome123', 'edge123', 'firefox120', 'safari17.5'];

export default defineConfig({
  build: { format: 'file' }, // imprint.astro becomes /imprint.html
  compressHTML: false, // keeps the spaces between inline elements
  devToolbar: { enabled: false },
  vite: { build: { target: browsers, cssTarget: browsers } },
});

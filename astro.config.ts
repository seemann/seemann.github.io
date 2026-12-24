import { defineConfig } from 'astro/config';

// The oldest browsers the site supports: Baseline Widely available in December 2026 (see decisions.md).
const browsers = ['chrome125', 'edge125', 'firefox127', 'safari17.5'];

export default defineConfig({
  build: { format: 'file' }, // imprint.astro becomes /imprint.html
  compressHTML: false, // keeps the spaces between inline elements
  devToolbar: { enabled: false },
  vite: { build: { target: browsers, cssTarget: browsers } },
});

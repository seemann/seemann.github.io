import { defineConfig } from 'astro/config';
import { getCompatibleVersions } from 'baseline-browser-mapping';

// The oldest browsers the site supports: Baseline Widely available on the day of the build, such as "chrome125".
const browsers = getCompatibleVersions()
  .filter(({ browser }) => ['chrome', 'edge', 'firefox', 'safari'].includes(browser))
  .map(({ browser, version }) => browser + version);

export default defineConfig({
  build: { format: 'file' }, // imprint.astro becomes /imprint.html
  compressHTML: false, // keeps the spaces between inline elements
  devToolbar: { enabled: false },
  vite: { build: { target: browsers, cssTarget: browsers } },
});

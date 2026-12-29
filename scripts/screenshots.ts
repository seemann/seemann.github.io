// Builds the site and takes full-page screenshots by day and night, on mobile and desktop.
// Run with `node scripts/screenshots.ts [page …]`, such as `components.html` or `"?season=winter"`.
// Pages have no leading slash, because Git Bash on Windows would turn it into a file path.
import { chromium } from '@playwright/test';
import { build, preview } from 'astro';

const pages = process.argv.slice(2);
if (pages.length === 0) pages.push('');

const viewports = {
  mobile: { width: 390, height: 844 },
  desktop: { width: 1280, height: 800 },
};

await build({ logLevel: 'warn' });
const server = await preview({ logLevel: 'warn' });
const browser = await chromium.launch();
try {
  for (const path of pages) {
    for (const [device, viewport] of Object.entries(viewports)) {
      for (const [theme, colorScheme] of [
        ['day', 'light'],
        ['night', 'dark'],
      ] as const) {
        const page = await browser.newPage({ viewport, colorScheme, deviceScaleFactor: 2 });
        const response = await page.goto(`http://localhost:${server.port}/${path}`, { waitUntil: 'networkidle' });
        if (!response?.ok()) throw new Error(`/${path} answered with ${response?.status()}`);
        const folder = path.replace(/\W+/g, ' ').trim() || 'home';
        const file = `test-results/screenshots/${folder}/${device}/${theme}.png`;
        await page.screenshot({ path: file, fullPage: true, animations: 'disabled' });
        console.log(file);
        await page.close();
      }
    }
  }
} finally {
  await browser.close();
  await server.stop();
}

import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  testMatch: '*.ts',
  use: {
    baseURL: 'http://localhost:4173',
  },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
    { name: 'firefox', use: { browserName: 'firefox' } },
    { name: 'webkit', use: { browserName: 'webkit' } },
  ],
  webServer: {
    // --ignore-lock keeps Astro's server in the foreground, also when an agent runs the tests.
    command: 'npm run build && npm run preview -- --port 4173 --ignore-lock',
    port: 4173,
    // Never test against a stale preview server: a port in use fails loudly instead.
    reuseExistingServer: false,
  },
});

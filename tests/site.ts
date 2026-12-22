import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const audit = async (page: Page) => {
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
};

// Every page except the home page: checked with axe and kept out of search results.
const subpages = ['/components.html', '/imprint.html', '/privacy.html', '/404.html'];

for (const colorScheme of ['light', 'dark'] as const) {
  test(`home page has no axe violations (${colorScheme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
    await page.goto('/');
    await audit(page);
  });
}

for (const path of ['/?season=winter', '/404.html?season=winter']) {
  for (const colorScheme of ['light', 'dark'] as const) {
    test(`${path} has no axe violations (${colorScheme})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.goto(path);
      await audit(page);
    });
  }
}

// The first and last day of winter and the days just outside it (getMonth counts from 0).
for (const [date, winter] of [['2026-11-30', false], ['2026-12-01', true], ['2027-02-28', true], ['2027-03-01', false]] as const) {
  test(`the season follows the date (${date})`, async ({ page }) => {
    await page.clock.setFixedTime(new Date(`${date}T12:00:00`));
    await page.goto('/');
    if (winter) await expect(page.locator('html')).toHaveAttribute('data-season', 'winter');
    else await expect(page.locator('html')).not.toHaveAttribute('data-season');
  });
}

for (const path of subpages) {
  for (const colorScheme of ['light', 'dark'] as const) {
    test(`${path} has no axe violations (${colorScheme})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.goto(path);
      await audit(page);
    });
  }
}

test('home page is complete without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/');
  for (const name of ['About', 'Work', 'Career', 'Say hi']) {
    await expect(page.getByRole('heading', { level: 2, name })).toBeVisible();
  }
  // Mops' scene is there as a static image; the night mode toggle needs JS and stays hidden.
  await expect(page.locator('pixel-mops img.summer')).toBeVisible();
  await expect(page.getByRole('button', { name: 'night mode' })).toBeHidden();
  await context.close();
});

for (const viewport of [{ width: 1280, height: 800 }, { width: 390, height: 844 }]) {
  test(`home page does not shift while loading (${viewport.width}px)`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.addInitScript(() => {
      (window as unknown as { cls: number }).cls = 0;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries() as unknown as { value: number; hadRecentInput: boolean }[]) {
          if (!entry.hadRecentInput) (window as unknown as { cls: number }).cls += entry.value;
        }
      }).observe({ type: 'layout-shift', buffered: true });
    });
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(500);
    const cls = await page.evaluate(() => (window as unknown as { cls: number }).cls);
    expect(cls).toBeLessThan(0.02);
  });
}

test('focused links show the pixel cursor and a thick underline', async ({ page }) => {
  await page.goto('/');
  const link = page.getByRole('link', { name: 'about' });
  await link.focus();
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Tab');
  await expect(link).toBeFocused();
  const style = await link.evaluate((el) => ({
    cursor: getComputedStyle(el, '::before').content,
    underline: getComputedStyle(el).textDecorationLine,
    thickness: getComputedStyle(el).textDecorationThickness,
  }));
  expect(style).toEqual({ cursor: '""', underline: 'underline', thickness: '3px' });
});

test('buttons slide their key on hover and focus, without an underline', async ({ page }) => {
  await page.goto('/');
  const button = page.getByRole('link', { name: 'GitHub', exact: true });
  const key = button.locator('.key');
  await expect(key).toHaveCSS('transform', 'none');
  await button.hover();
  await expect(key).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 12, 0)');
  await page.mouse.move(0, 0);
  await expect(key).toHaveCSS('transform', 'none');
  await button.focus();
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Tab');
  await expect(button).toBeFocused();
  await expect(key).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 12, 0)');
  await expect(button).toHaveCSS('text-decoration-line', 'none');
});

test('night mode toggle switches the theme and remembers it', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'night mode' });
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');

  // Small to look at, but the target stays 44px high: a tap above the frame counts.
  const box = (await toggle.boundingBox())!;
  await page.mouse.click(box.x + box.width / 2, box.y - 9);
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await page.mouse.click(box.x + box.width / 2, box.y + box.height + 9);
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');

  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'night');
  await expect(page.locator('meta[name="theme-color"]').first()).toHaveAttribute('content', '#14182a');

  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'night');
  await expect(page.locator('meta[name="theme-color"]').first()).toHaveAttribute('content', '#14182a');
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
});

test('night mode toggle switches to day when the system is dark', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'night mode' });
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'day');
});

test('Mops wakes up and falls asleep again', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const mops = page.getByRole('button', { name: 'Pixel cat Mops awake' });
  await expect(mops).toHaveAttribute('aria-pressed', 'false');
  await mops.click();
  await expect(mops).toHaveAttribute('aria-pressed', 'true');
  await mops.click();
  await expect(mops).toHaveAttribute('aria-pressed', 'false');
});

test('Mops wakes up on a press and lies down again on the next', async ({ page }) => {
  await page.clock.install();
  await page.goto('/');
  await page.clock.runFor(7000);
  const mops = page.getByRole('button', { name: 'Pixel cat Mops awake' });
  await expect(mops).toHaveAttribute('aria-pressed', 'false');
  await mops.click();
  await page.clock.runFor(3200);
  await expect(mops).toHaveAttribute('aria-pressed', 'true');
  await mops.click();
  await page.clock.runFor(1000);
  await expect(mops).toHaveAttribute('aria-pressed', 'true');
  await page.clock.runFor(4000);
  await expect(mops).toHaveAttribute('aria-pressed', 'false');
});

test('skip link moves focus to the main content', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  // The skip link floats above the page and pushes nothing down.
  expect((await page.locator('header').boundingBox())!.y).toBe(0);
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
});

test('the logo leads home and the header stays in place', async ({ page }) => {
  await page.goto('/?season=winter');
  // Halfway through its loop the snow reaches below the sky, but nothing may scroll the sky itself.
  const scrolled = await page.locator('.sky').evaluate((sky) => {
    for (const animation of sky.getAnimations({ subtree: true })) animation.currentTime = 30_000;
    sky.scrollTop = 50;
    return sky.scrollTop;
  });
  expect(scrolled).toBe(0);

  await page.evaluate(() => window.scrollTo({ top: 60, behavior: 'instant' }));
  await page.getByRole('link', { name: 'Manuel Seemann, home' }).click();
  await expect(page).toHaveURL('/');
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
});

test('search engine files are consistent', async ({ page, request }) => {
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toMatch(/^Sitemap: https:\/\/www\.manuelseemann\.de\/sitemap\.xml$/m);
  const sitemap = await (await request.get('/sitemap.xml')).text();
  const listed = [...sitemap.matchAll(/<loc>(.+?)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  expect(listed).toEqual(['/']);

  // The start page names itself as canonical and describes its owner as JSON-LD.
  await page.goto('/');
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://www.manuelseemann.de/');
  const person = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? '');
  expect(person).toMatchObject({ '@type': 'Person', name: 'Manuel Seemann' });

  // Pages that are not listed stay out of search results.
  for (const path of subpages) {
    await page.goto(path);
    await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex');
  }
});

// The artwork spans these pixels of the scene's 50: sunflower to crate, snowman to crate.
for (const [season, left, right] of [['summer', 1, 44], ['winter', 0, 49]] as const) {
  test(`Mops is centered on narrow screens (${season})`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/?season=${season}`);
    const box = await page.locator('pixel-mops').boundingBox();
    const middle = box!.x + (box!.width * (left + right)) / 2 / 50;
    expect(Math.abs(middle - 195)).toBeLessThan(3);
  });
}

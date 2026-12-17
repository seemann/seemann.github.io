import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const audit = async (page: Page) => {
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
};

for (const colorScheme of ['light', 'dark'] as const) {
  test(`home page has no axe violations (${colorScheme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
    await page.goto('/');
    await audit(page);
  });
}

for (const path of ['/components.html', '/imprint.html', '/privacy.html', '/404.html']) {
  test(`${path} has no axe violations`, async ({ page }) => {
    await page.goto(path);
    await audit(page);
  });
}

test('night mode toggle switches the theme and remembers it', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'night mode' });
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');

  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'night');

  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'night');
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
});

test('Mops wakes up and falls asleep again', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const mops = page.getByRole('button', { name: 'Pixel cat Mops' });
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
  const mops = page.getByRole('button', { name: 'Pixel cat Mops' });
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
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
});

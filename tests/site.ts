import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const audit = async (page: Page) => {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
};

// Every page except the home page: checked with axe and kept out of search results.
const subpages = ['/components.html', '/imprint.html', '/privacy.html', '/404.html'];

for (const colorScheme of ['light', 'dark'] as const) {
  test(`home page has no axe violations (${colorScheme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
    await page.goto('/?season=summer');
    await audit(page);
  });
}

// axe skips text near gradients and pseudo-elements, so the audit above says nothing about the sea.
for (const colorScheme of ['light', 'dark'] as const) {
  test(`text in the sea has enough contrast (${colorScheme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
    await page.goto('/?season=summer');
    // A variable, because axe reads "checks" but its types do not know it.
    const options = { runOnly: ['color-contrast'], checks: { 'color-contrast': { options: { ignorePseudo: true } } } };
    const { violations, incomplete, passes } = await new AxeBuilder({ page })
      .include('#about')
      .options(options)
      .analyze();
    expect({ violations, incomplete }).toEqual({ violations: [], incomplete: [] });
    expect(passes).toHaveLength(1);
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
for (const [date, winter] of [
  ['2026-11-30', false],
  ['2026-12-01', true],
  ['2027-02-28', true],
  ['2027-03-01', false],
] as const) {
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
      await page.goto(`${path}?season=summer`);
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
  // Nor does the pause button, so nothing may move.
  await expect(page.getByRole('button', { name: 'pause animations' })).toBeHidden();
  expect(await moving(page)).toEqual([]);
  await context.close();
});

for (const viewport of [
  { width: 1280, height: 800 },
  { width: 390, height: 844 },
]) {
  test(`home page does not shift while loading (${viewport.width}px)`, async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'only Chromium reports layout shifts');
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

// axe does not check focus indicators. The footer has its own background, so it needs its own cursor color.
for (const colorScheme of ['light', 'dark'] as const) {
  test(`the focus cursor stands out in the footer (${colorScheme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto('/');
    const link = page.getByRole('link', { name: 'Privacy' });
    await link.focus();
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Tab');
    await expect(link).toBeFocused();
    const contrast = await link.evaluate((el) => {
      const luminance = (color: string) => {
        const [r, g, b] = color
          .match(/[\d.]+/g)!
          .map((v) => Number(v) / 255)
          .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      };
      const cursor = luminance(getComputedStyle(el, '::before').backgroundColor);
      const wood = luminance(getComputedStyle(el.closest('.footer')!).backgroundColor);
      return (Math.max(cursor, wood) + 0.05) / (Math.min(cursor, wood) + 0.05);
    });
    expect(contrast).toBeGreaterThanOrEqual(3);
  });
}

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

test('buttons keep a frame in forced colors', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active' });
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'GitHub', exact: true })).toHaveCSS('border-top-style', 'solid');
});

// Names of the animations that run by themselves; "overscroll" follows the scroll position.
const moving = (page: Page) =>
  page.evaluate(() =>
    document
      .getAnimations()
      .filter((a): a is CSSAnimation => a instanceof CSSAnimation && a.playState === 'running')
      .map((a) => a.animationName)
      .filter((name) => name !== 'overscroll'),
  );

for (const [season, colorScheme, expected] of [
  ['winter', 'light', ['snow', 'swim', 'rise']],
  ['summer', 'light', ['drift', 'swim', 'rise']],
  ['summer', 'dark', ['twinkle', 'swim', 'rise']],
] as const) {
  test(`the pause button stops everything that moves (${season}, ${colorScheme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto(`/?season=${season}`);
    expect(await moving(page)).toEqual(expect.arrayContaining([...expected]));

    const pause = page.getByRole('button', { name: 'pause animations' });
    const mops = page.getByRole('button', { name: 'Pixel cat Mops awake' });
    await expect(mops).toHaveAttribute('aria-pressed', 'true');
    await pause.click();
    await expect(pause).toHaveAttribute('aria-pressed', 'true');
    await expect(mops).toHaveAttribute('aria-pressed', 'false');
    // Pressing Mops still works, without an animation.
    await mops.click();
    await expect(mops).toHaveAttribute('aria-pressed', 'true');
    await mops.click();
    await expect(mops).toHaveAttribute('aria-pressed', 'false');
    await expect.poll(() => moving(page)).toEqual([]);
    await audit(page);

    await pause.click();
    await expect(pause).toHaveAttribute('aria-pressed', 'false');
    expect(await moving(page)).toEqual(expect.arrayContaining([...expected]));
  });
}

test('fish and bubbles move in whole pixels, so they stay crisp', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await page.goto('/');
  const blurred = await page.locator('.fish, .bubble').evaluateAll((sprites) =>
    sprites.flatMap((sprite) => {
      const animation = sprite
        .getAnimations()
        .find((a) => ['swim', 'rise'].includes((a as CSSAnimation).animationName))!;
      animation.pause();
      const start = sprite.getBoundingClientRect();
      return Array.from({ length: 40 }, (_, i) => {
        animation.currentTime = i * 1230;
        const { x, y } = sprite.getBoundingClientRect();
        return [x - start.x, y - start.y];
      }).filter((move) => move.some((px) => Math.abs(px - Math.round(px)) > 0.02));
    }),
  );
  expect(blurred).toEqual([]);
});

test('the pause choice applies to every page, and any page can change it', async ({ page }) => {
  const pause = page.getByRole('button', { name: 'pause animations' });
  const pages = ['/', ...subpages];
  for (const [i, path] of pages.entries()) {
    // Still playing: pause here, and the next page has to follow. There, play again.
    await page.goto(`${path}?season=winter`);
    await expect(pause).toHaveAttribute('aria-pressed', 'false');
    expect(await moving(page)).toContain('snow');
    await pause.click();

    await page.goto(`${pages[(i + 1) % pages.length]}?season=winter`);
    await expect(pause).toHaveAttribute('aria-pressed', 'true');
    expect(await moving(page)).toEqual([]);
    await audit(page);
    await pause.click();
    expect(await moving(page)).toContain('snow');
  }
});

test('the pause choice reaches pages that are already open', async ({ page, context }) => {
  await page.goto('/');
  const other = await context.newPage();
  await other.goto('/imprint.html');
  await other.getByRole('button', { name: 'pause animations' }).click();
  const pause = page.getByRole('button', { name: 'pause animations' });
  await expect(pause).toHaveAttribute('aria-pressed', 'true');

  // Back button: the page returns from memory with its old state and only gets "pageshow".
  await page.evaluate(() => {
    localStorage.removeItem('motion');
    window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }));
  });
  await expect(pause).toHaveAttribute('aria-pressed', 'false');
});

for (const season of ['summer', 'winter']) {
  test(`nothing moves with reduced motion (${season})`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`/?season=${season}`);
    expect(await moving(page)).toEqual([]);
    await expect(page.getByRole('button', { name: 'pause animations' })).toBeHidden();
  });
}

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

test('the night mode choice reaches pages that are already open', async ({ page, context }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  const legal = await context.newPage();
  await legal.goto('/imprint.html');
  const home = await context.newPage();
  await home.emulateMedia({ colorScheme: 'light' });
  await home.goto('/');
  await home.getByRole('button', { name: 'night mode' }).click();
  const toggle = page.getByRole('button', { name: 'night mode' });
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  for (const open of [page, legal]) await expect(open.locator('html')).toHaveAttribute('data-theme', 'night');

  // Back button: the page returns from memory with its old state and only gets "pageshow".
  await page.evaluate(() => {
    localStorage.setItem('theme', 'day');
    window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }));
  });
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'day');
});

// Firefox for iOS recolors pages in its website dark mode; this tag opts out (see decisions.md).
test('every page opts out of Dark Reader', async ({ page }) => {
  for (const path of ['/', ...subpages]) {
    await page.goto(path);
    await expect(page.locator('head > meta[name="darkreader-lock"]')).toHaveCount(1);
  }
});

// Layers rank in the order in which they first appear, so CSS that comes too early turns them around.
test('the cascade layers keep their order on every page', async ({ page }) => {
  for (const path of ['/', ...subpages]) {
    await page.goto(path);
    const layers = await page.evaluate(() =>
      [...document.styleSheets]
        .flatMap((sheet) => [...sheet.cssRules])
        .flatMap((rule) =>
          rule instanceof CSSLayerStatementRule
            ? [...rule.nameList]
            : rule instanceof CSSLayerBlockRule
              ? [rule.name]
              : [],
        ),
    );
    expect([...new Set(layers)]).toEqual(['tokens', 'theme', 'base', 'components', 'utilities']);
  }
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
  // The sea covers the outline of <main>, so its text block shows the focus.
  await expect(page.locator('#about .text')).toHaveCSS('outline-style', 'solid');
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

test('every page links the favicons, and they load', async ({ page }) => {
  for (const path of ['/', ...subpages]) {
    await page.goto(path);
    const hrefs = await page
      .locator('link[rel=icon], link[rel=apple-touch-icon]')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href')));
    expect(hrefs).toEqual(['/favicon.ico', '/favicon.svg', '/apple-touch-icon.png']);
  }
  // Browsers decode each file at its size. The preview server answers unknown paths with HTML, so a status alone proves nothing.
  for (const [href, size] of [
    ['/favicon.ico', 32],
    ['/favicon.svg', null],
    ['/apple-touch-icon.png', 180],
  ] as const) {
    const width = await page.evaluate(async (src) => {
      const image = new Image();
      image.src = src;
      await image.decode();
      return image.naturalWidth;
    }, href);
    if (size) expect(width).toBe(size);
  }
});

// The tufts, in winter the drifts, reach up into the element above, which must not cover them. Checked at the edge of the page, beside the text.
test('nothing covers the grass', async ({ page }) => {
  for (const path of ['/', ...subpages]) {
    await page.goto(`${path}?season=winter`);
    const onTop = await page.locator('.grass').evaluateAll((strips) =>
      strips.map((strip) => {
        strip.scrollIntoView({ block: 'center', behavior: 'instant' });
        return document.elementFromPoint(2, strip.getBoundingClientRect().top + 2) === strip;
      }),
    );
    expect(onTop, path).toEqual(onTop.map(() => true));
    expect(onTop.length, path).toBeGreaterThan(0);
  }
});

// The artwork spans these pixels of the scene's 50: sunflower to crate, snowman to crate.
for (const [season, left, right] of [
  ['summer', 1, 44],
  ['winter', 0, 49],
] as const) {
  test(`Mops is centered on narrow screens (${season})`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/?season=${season}`);
    const box = await page.locator('pixel-mops').boundingBox();
    const middle = box!.x + (box!.width * (left + right)) / 2 / 50;
    expect(Math.abs(middle - 195)).toBeLessThan(3);
  });
}

test('the moon keeps clear of the navigation and the headline', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  for (const width of [320, 402, 640, 641, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    const moon = (await page.locator('.crescent').boundingBox())!;
    for (const text of await page.locator('.nav a, h1').all()) {
      const box = (await text.boundingBox())!;
      const apartX = moon.x + moon.width <= box.x || box.x + box.width <= moon.x;
      const apartY = moon.y + moon.height <= box.y || box.y + box.height <= moon.y;
      expect(apartX || apartY, `${await text.innerText()} at ${width}px`).toBe(true);
    }
  }
});

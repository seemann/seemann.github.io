---
name: screenshots
description: Takes full-page screenshots of the site by day and night, on mobile and desktop. Use to check a visible change in the browser, and for the screenshots in the final message.
---

1. Run `node scripts/screenshots.ts` with the pages the change affects, without a leading slash:
   - no argument: the home page in the current season
   - `"?season=summer" "?season=winter"`: the home page in both seasons, if the change affects the sky, the grass or Mops
   - `components.html`: if a component changed
2. Look at every picture in `test-results/screenshots/`, not only at the first one. Look for cut-off or
   overlapping content, wrong colors in one theme, and gaps that differ from the rest of the page.
3. Fix what is wrong and run it again. Then send the pictures of the changed pages with the final message.

The script builds the site first, so it always shows the current code. Animations are reset to their start, so
check movement, hover and focus in a browser. `npm test` empties `test-results/`: take the pictures after it.
If the browser is missing, run `npx playwright install --with-deps chromium`.

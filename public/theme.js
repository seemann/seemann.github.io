// Apply a stored night mode choice and the season before the first paint to avoid a flash.
// Loaded as a blocking script in <head> of every page (see Theme.ts for the toggle).
try {
  const theme = localStorage.getItem('theme');
  if (theme === 'day' || theme === 'night') {
    document.documentElement.dataset.theme = theme;
    // The browser bar color tags follow the system setting; a stored choice overrides both.
    // Same colors in Theme.ts: the top of the sky, --colorSky500 and --colorNightSky900.
    for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
      meta.content = theme === 'night' ? '#14182a' : '#5aaee6';
    }
  }
} catch {}

// Season: winter from December to February, otherwise summer (no attribute).
// ?season=winter or ?season=summer overrides the date, e.g. to preview or test.
{
  const season = new URLSearchParams(location.search).get('season');
  const winter = season ? season === 'winter' : [11, 0, 1].includes(new Date().getMonth());
  if (winter) document.documentElement.dataset.season = 'winter';
}

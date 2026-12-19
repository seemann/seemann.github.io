// Apply a stored night mode choice and the season before the first paint to avoid a flash.
// Loaded as a blocking script in <head> of every page. Theme.ts calls applyTheme for the toggle.

// The browser bar color tags follow the system setting; a chosen theme overrides both.
// Colors are the top of the sky: --colorSky500 and --colorNightSky900.
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
    meta.content = theme === 'night' ? '#14182a' : '#5aaee6';
  }
}

try {
  const theme = localStorage.getItem('theme');
  if (theme === 'day' || theme === 'night') applyTheme(theme);
} catch {}

// Season: winter from December to February, otherwise summer (no attribute).
// ?season=winter or ?season=summer overrides the date, e.g. to preview or test.
{
  const season = new URLSearchParams(location.search).get('season');
  const winter = season ? season === 'winter' : [11, 0, 1].includes(new Date().getMonth());
  if (winter) document.documentElement.dataset.season = 'winter';
}

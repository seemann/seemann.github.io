// Apply the stored night mode and pause choices and the season before the first paint to avoid a flash.
// Loaded as a blocking script in <head> of every page. Theme.ts and Motion.ts call the functions again.

// The browser bar color tags follow the system setting; a chosen theme overrides both.
// Colors are the top of the sky: --colorSky500 and --colorNightSky900.
/** @param {'day' | 'night'} theme */
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
    meta.setAttribute('content', theme === 'night' ? '#14182a' : '#5aaee6');
  }
}

function applyStoredTheme() {
  try {
    const theme = localStorage.getItem('theme');
    if (theme === 'day' || theme === 'night') applyTheme(theme);
  } catch {}
}
applyStoredTheme();
// The choice may change in another tab, or before the back button brings this page back from memory.
// Here and not in Theme.ts, because pages without the night mode switch follow too.
addEventListener('storage', applyStoredTheme);
addEventListener('pageshow', applyStoredTheme);

// The pause button's choice. If storage is blocked, the page keeps its current state.
function applyMotion() {
  try {
    if (localStorage.getItem('motion') === 'paused') document.documentElement.dataset.motion = 'paused';
    else delete document.documentElement.dataset.motion;
  } catch {}
}
applyMotion();

// Season: winter from December to February, otherwise summer (no attribute).
// ?season=winter or ?season=summer overrides the date, e.g. to preview or test.
{
  const season = new URLSearchParams(location.search).get('season');
  const winter = season ? season === 'winter' : [11, 0, 1].includes(new Date().getMonth());
  if (winter) document.documentElement.dataset.season = 'winter';
}

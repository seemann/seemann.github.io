// Apply a stored night mode choice before the first paint to avoid a flash.
// Loaded as a blocking script in <head> of every page (see Theme.ts for the toggle).
try {
  const theme = localStorage.getItem('theme');
  if (theme === 'day' || theme === 'night') document.documentElement.dataset.theme = theme;
} catch {}

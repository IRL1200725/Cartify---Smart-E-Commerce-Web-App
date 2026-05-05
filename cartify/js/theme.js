/* ============================================
   THEME
============================================ */

/**
 * Apply a theme by toggling the .light class on <html>.
 * The icon in the nav button flips to match the current state.
 *   dark mode  -> show sun  (click to go light)
 *   light mode -> show moon (click to go dark)
 */
function applyTheme(theme) {
  const isLight = theme === 'light';
  document.documentElement.classList.toggle('light', isLight);

  const icon = document.getElementById('theme-icon');
  if (icon) icon.textContent = isLight ? '🌙' : '☀️';

  localStorage.setItem('cartify-theme', theme);
}

/** Toggle between dark and light, then save the preference. */
function toggleTheme() {
  const current = document.documentElement.classList.contains('light') ? 'light' : 'dark';
  applyTheme(current === 'light' ? 'dark' : 'light');
}



/* ============================================
   INITIALIZATION
============================================ */

// Restore saved theme preference (defaults to dark)
const savedTheme = localStorage.getItem('cartify-theme') || 'dark';
applyTheme(savedTheme);

// Render the home page and set up the nav
renderHome();
updateCartBadge();
updateNavUser();

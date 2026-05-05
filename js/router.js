/* ============================================
   PAGE NAVIGATION
============================================ */

let previousPage    = 'home';
let currentPage     = 'home';
let lastRealPage    = 'home'; // the last non-auth page — used by closeAuthOverlay

const AUTH_PAGES = new Set([
  'login', 'register', 'forgot-password', 'reset-password', 'profile', 'wishlist'
]);

function showPage(name, navButton, pushHistory = true) {
  previousPage = currentPage;
  currentPage  = name;

  // Remember the last non-auth page so closing an overlay always
  // returns to a real page, not another auth overlay.
  if (!AUTH_PAGES.has(name)) {
    lastRealPage = name;
  }

  if (pushHistory) {
    window.history.pushState({ page: name }, '', '#' + name);
  }

  // Auth pages render as overlays — don't touch the page containers
  if (AUTH_PAGES.has(name)) {
    renderAuthOverlay(name);
    return;
  }

  // Hide all normal pages, show the target
  document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
  const el = document.getElementById('page-' + name);
  if (el) el.classList.add('active');

  // Update the active nav link
  document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
  if (navButton) {
    navButton.classList.add('active');
  } else {
    const match = document.querySelector(`.nav-link[data-page="${name}"]`);
    if (match) match.classList.add('active');
  }

  const renderers = {
    home:     renderHome,
    shop:     renderShop,
    cart:     renderCart,
    checkout: renderCheckout,
    orders:   renderOrders,
    admin:    renderAdmin,
  };
  if (renderers[name]) renderers[name]();

  window.scrollTo(0, 0);
}

function goBack() {
  // If the previous page was also auth, fall back to the last real page
  const destination = (!previousPage || AUTH_PAGES.has(previousPage))
    ? lastRealPage
    : previousPage;
  showPage(destination);
}

/**
 * Close the auth overlay and return to the last real page.
 * Switching between auth pages (login → forgot-password) must
 * never trap the user — ✕ always escapes to a normal page.
 */
function dismissAuthOverlay() {
  const overlay = document.getElementById('auth-overlay');
  if (overlay) {
    overlay.classList.remove('visible');
    setTimeout(() => overlay.remove(), 250);
  }
  // Clear the auth hash and go to the last real page
  const destination = lastRealPage || 'home';
  window.history.replaceState({ page: destination }, '', '#' + destination);
  currentPage = destination;

  // Make sure the right page is visible (it may already be rendered)
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const el = document.getElementById('page-' + destination);
  if (el) el.classList.add('active');

  // Update nav highlight
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  const match = document.querySelector(`.nav-link[data-page="${destination}"]`);
  if (match) match.classList.add('active');
}

// Browser back/forward button
window.addEventListener('popstate', function(event) {
  const page = event.state?.page || 'home';
  document.getElementById('auth-overlay')?.remove();
  showPage(page, null, false);
});

window.history.replaceState({ page: 'home' }, '', '#home');

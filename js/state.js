/* ============================================
   STATE
============================================ */

// ── Cart ──────────────────────────────────
let cart           = JSON.parse(localStorage.getItem('cartify-cart') || '[]');
let couponApplied  = false;

// ── Shop filters ──────────────────────────
let activeCategory = null;
let activeRating   = null;
let shopPage       = 1;

// ── Pages ─────────────────────────────────
let activeAdminTab = 'overview';
let detailQuantity = 1;
let checkoutStep   = 1;

// ── Auth ──────────────────────────────────
// Simulated user store (persisted to localStorage)
let users        = JSON.parse(localStorage.getItem('cartify-users') || '[]');
let currentUser  = JSON.parse(localStorage.getItem('cartify-current-user') || 'null');

// ── Reviews ───────────────────────────────
// { productId: [ { userId, name, rating, title, body, date, helpful } ] }
let reviews = JSON.parse(localStorage.getItem('cartify-reviews') || '{}');

// ── Wishlist ──────────────────────────────
// Set of product IDs the current user has wishlisted
let wishlist = new Set(JSON.parse(localStorage.getItem('cartify-wishlist') || '[]'));


/* ── Persistence helpers ─────────────────── */

function saveCart()     { localStorage.setItem('cartify-cart',         JSON.stringify(cart)); }
function saveUsers()    { localStorage.setItem('cartify-users',        JSON.stringify(users)); }
function saveReviews()  { localStorage.setItem('cartify-reviews',      JSON.stringify(reviews)); }
function saveWishlist() { localStorage.setItem('cartify-wishlist',     JSON.stringify([...wishlist])); }

function saveCurrentUser(user) {
  currentUser = user;
  localStorage.setItem('cartify-current-user', JSON.stringify(user));
}

function clearCurrentUser() {
  currentUser = null;
  localStorage.removeItem('cartify-current-user');
}

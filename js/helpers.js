/* ============================================
   HELPERS
============================================ */

/** Format a number as a Philippine Peso price string */
function formatPrice(amount) {
  return '₱' + Number(amount).toLocaleString('en-PH', { minimumFractionDigits: 0 });
}

/** Find a product by its ID */
function getProduct(id) {
  return PRODUCTS.find(p => p.id === id);
}

/** Total number of items in cart */
function cartItemCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

/** Total price of all items in cart */
function cartSubtotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

/** Update the cart item count badge in the nav */
function updateCartBadge() {
  document.getElementById('cart-count').textContent = cartItemCount();
}

/** Generate star icons string (e.g. "★★★★☆") */
function starIcons(rating) {
  const full  = Math.round(rating);
  const empty = 5 - full;
  return '★'.repeat(full) + '☆'.repeat(empty);
}

/** Generate clickable star rating input HTML */
function starRatingInput(name, selected = 0) {
  return [5, 4, 3, 2, 1].map(n => `
    <label class="star-input-label" title="${n} star${n > 1 ? 's' : ''}">
      <input type="radio" name="${name}" value="${n}" ${n === selected ? 'checked' : ''}>
      <span>★</span>
    </label>
  `).join('');
}

/** Get all reviews for a product */
function getProductReviews(productId) {
  return reviews[productId] || [];
}

/** Average rating for a product from user reviews */
function reviewAverage(productId) {
  const list = getProductReviews(productId);
  if (!list.length) return null;
  return (list.reduce((s, r) => s + r.rating, 0) / list.length).toFixed(1);
}

/** Simple hash for passwords (NOT secure — demo only) */
function hashPassword(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i);
    hash |= 0;
  }
  return String(hash);
}

/** Returns true if a user is logged in */
function isLoggedIn() {
  return currentUser !== null;
}

/** Update the nav user area based on login state */
function updateNavUser() {
  const area = document.getElementById('nav-user-area');
  if (!area) return;

  if (isLoggedIn()) {
    const initials = currentUser.firstName.charAt(0) + currentUser.lastName.charAt(0);
    area.innerHTML = `
      <div class="nav-user-menu" id="nav-user-menu">
        <button class="nav-avatar" onclick="toggleUserMenu()" title="${currentUser.firstName} ${currentUser.lastName}">
          ${initials.toUpperCase()}
        </button>
        <div class="user-dropdown" id="user-dropdown">
          <div class="user-dropdown-header">
            <div class="user-dropdown-name">${currentUser.firstName} ${currentUser.lastName}</div>
            <div class="user-dropdown-email">${currentUser.email}</div>
          </div>
          <div class="user-dropdown-divider"></div>
          <button class="user-dropdown-item" onclick="closeUserMenu(); showPage('profile')">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="5" r="2.5" stroke="currentColor" stroke-width="1.2"/><path d="M2 12c0-2.76 2.24-5 5-5s5 2.24 5 5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>
            My Profile
          </button>
          <button class="user-dropdown-item" onclick="closeUserMenu(); showPage('orders')">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><rect x="2" y="2" width="10" height="10" rx="2" stroke="currentColor" stroke-width="1.2"/><path d="M5 7h4M5 5h4M5 9h2" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>
            My Orders
          </button>
          <button class="user-dropdown-item" onclick="closeUserMenu(); showPage('wishlist')">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 11.5S1.5 8 1.5 4.5a2.5 2.5 0 015-0 2.5 2.5 0 015 0C11.5 8 7 11.5 7 11.5z" stroke="currentColor" stroke-width="1.2"/></svg>
            Wishlist
          </button>
          <div class="user-dropdown-divider"></div>
          <button class="user-dropdown-item danger" onclick="closeUserMenu(); logOut()">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M5 7h7M9 5l2 2-2 2M8 2H3a1 1 0 00-1 1v8a1 1 0 001 1h5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>
            Log Out
          </button>
        </div>
      </div>
    `;
  } else {
    area.innerHTML = `
      <button class="btn-nav-login" onclick="showPage('login')">Log In</button>
      <button class="btn-nav-signup" onclick="showPage('register')">Sign Up</button>
    `;
  }
}

function toggleUserMenu() {
  document.getElementById('user-dropdown')?.classList.toggle('open');
}

function closeUserMenu() {
  document.getElementById('user-dropdown')?.classList.remove('open');
}

// Close dropdown when clicking outside
document.addEventListener('click', function(e) {
  if (!e.target.closest('#nav-user-menu')) {
    closeUserMenu();
  }
});

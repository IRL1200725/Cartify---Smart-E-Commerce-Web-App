/* ============================================
   PRODUCT CARD (shared template)
============================================ */

function renderProductCard(product) {
  const badgeLabel  = product.badge === 'new' ? 'New' : product.badge === 'sale' ? 'Sale' : 'Hot';
  const isWishlisted = wishlist.has(product.id);

  return `
    <div class="product-card" onclick="showDetail(${product.id})">

      <!-- Wishlist — on the card (not inside image) so overflow:hidden never clips it -->
      <button class="wishlist-btn ${isWishlisted ? 'wishlisted' : ''}"
              onclick="event.stopPropagation(); toggleWishlist(${product.id}); this.classList.toggle('wishlisted'); this.textContent = this.classList.contains('wishlisted') ? '♥' : '♡';"
              title="${isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}">
        ${isWishlisted ? '♥' : '♡'}
      </button>

      <!-- Image -->
      <div class="product-card-image">
        ${product.badge ? `<span class="product-badge ${product.badge}">${badgeLabel}</span>` : ''}
        <img src="${product.image}" alt="${product.name}" loading="lazy">
      </div>

      <!-- Info -->
      <div class="product-card-body">
        <div class="product-brand">${product.brand}</div>
        <div class="product-name">${product.name}</div>
        <div class="product-rating">
          <span class="star-icons">${starIcons(product.rating)}</span>
          <span class="review-count">(${product.reviews.toLocaleString()})</span>
        </div>
        <div class="product-card-footer">
          <div class="product-price-group">
            <span class="product-price">${formatPrice(product.price)}</span>
            ${product.oldPrice ? `<span class="product-old-price">${formatPrice(product.oldPrice)}</span>` : ''}
          </div>
          <button class="add-to-cart-btn"
                  onclick="event.stopPropagation(); addToCart(${product.id})"
                  title="Add to cart">
            Add
          </button>
        </div>
      </div>

    </div>
  `;
}

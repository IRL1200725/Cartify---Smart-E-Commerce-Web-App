/* ============================================
   CART
============================================ */

function addToCart(productId, showNotification = true) {
  const product = getProduct(productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.qty++;
  } else {
    cart.push({
      id:    product.id,
      name:  product.name,
      price: product.price,
      image: product.image,
      brand: product.brand,
      qty:   1,
    });
  }

  saveCart();
  updateCartBadge();

  if (showNotification) {
    showToast(`${product.name.split(' ').slice(0, 3).join(' ')} added ✓`, 'success');
  }
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartBadge();
  renderCart();
}

function changeCartQuantity(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  updateCartBadge();
  renderCart();
}

function applyCoupon() {
  const code = document.getElementById('coupon-input')?.value.trim().toUpperCase();
  if (code === 'SAVE20' || code === 'CARTIFY') {
    couponApplied = true;
    showToast('Coupon applied! 20% off ✓', 'success');
    renderCart();
  } else {
    showToast('Invalid coupon code', 'error');
  }
}

function renderCart() {
  const page = document.getElementById('page-cart');

  if (cart.length === 0) {
    page.innerHTML = `
      <div class="cart-page">
        <h1 class="page-title">Your Cart</h1>
        <div class="cart-empty">
          <div class="cart-empty-icon">🛒</div>
          <h3 style="font-size: 1.35rem; font-weight: 700; margin-bottom: .45rem">Your cart is empty</h3>
          <p style="margin-bottom: 1.5rem; color: var(--text-2)">Find products you'll love!</p>
          <button class="btn-small filled" onclick="showPage('shop')">Start Shopping</button>
        </div>
      </div>
    `;
    return;
  }

  const subtotal = cartSubtotal();
  const discount = couponApplied ? subtotal * 0.2 : 0;
  const shipping = subtotal >= 2500 ? 0 : 200;
  const total    = subtotal - discount + shipping;

  page.innerHTML = `
    <div class="cart-page">
      <h1 class="page-title">Your Cart</h1>

      <div class="cart-layout">

        <!-- Cart items -->
        <div>
          <div class="cart-items">
            ${cart.map(item => `
              <div class="cart-item">
                <div class="cart-item-image">
                  <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-info">
                  <div class="cart-item-name">${item.name}</div>
                  <div class="cart-item-brand">${item.brand || ''}</div>
                  <div class="cart-item-price">${formatPrice(item.price)}</div>
                </div>
                <div class="cart-item-controls">
                  <div class="qty-stepper">
                    <button onclick="changeCartQuantity(${item.id}, -1)" style="width:28px;height:28px">−</button>
                    <span>${item.qty}</span>
                    <button onclick="changeCartQuantity(${item.id}, 1)" style="width:28px;height:28px">+</button>
                  </div>
                  <span class="cart-item-subtotal">${formatPrice(item.price * item.qty)}</span>
                  <button class="remove-btn" onclick="removeFromCart(${item.id})">✕</button>
                </div>
              </div>
            `).join('')}
          </div>
          <div style="margin-top: .85rem">
            <button class="btn-small outlined" onclick="showPage('shop')">← Continue Shopping</button>
          </div>
        </div>

        <!-- Order summary -->
        <div class="order-summary">
          <div class="order-summary-title">Order Summary</div>

          <div class="summary-row">
            <span class="summary-row-label">Subtotal (${cartItemCount()} items)</span>
            <span>${formatPrice(subtotal)}</span>
          </div>

          ${discount > 0 ? `
            <div class="summary-row">
              <span class="summary-row-label">Discount (20%)</span>
              <span class="text-green">-${formatPrice(discount)}</span>
            </div>
          ` : ''}

          <div class="summary-row">
            <span class="summary-row-label">Shipping</span>
            <span>${shipping === 0 ? '<span class="text-green">FREE</span>' : formatPrice(shipping)}</span>
          </div>

          ${subtotal < 2500 ? `
            <div style="font-size: .7rem; color: var(--text-3); margin-top: .18rem">
              Add ${formatPrice(2500 - subtotal)} more for free shipping
            </div>
          ` : ''}

          <div class="divider"></div>

          <div class="coupon-row">
            <input class="coupon-input" id="coupon-input"
                   placeholder="COUPON CODE" value="${couponApplied ? 'SAVE20' : ''}">
            <button class="btn-small outlined" style="padding: .4rem .6rem; font-size: .75rem; white-space: nowrap"
                    onclick="applyCoupon()">Apply</button>
          </div>

          <div class="summary-row summary-total">
            <span>Total</span>
            <span>${formatPrice(total)}</span>
          </div>

          <div style="margin-top: 1rem">
            <button class="btn-small filled" style="width: 100%; padding: .72rem"
                    onclick="showPage('checkout')">Checkout →</button>
          </div>

          <div class="cart-secure-note">🔒 Secure checkout · Free 30-day returns</div>
        </div>

      </div>
    </div>
  `;
}



/* ============================================
   CHECKOUT
============================================ */

function renderCheckout() {
  const subtotal = cartSubtotal();
  const discount = couponApplied ? subtotal * 0.2 : 0;
  const shipping = subtotal >= 2500 ? 0 : 200;
  const total    = subtotal - discount + shipping;

  const stepNames = ['Shipping', 'Payment', 'Review'];

  const stepsHTML = stepNames.map((name, index) => {
    const stepNum    = index + 1;
    const isComplete = stepNum < checkoutStep;
    const isActive   = stepNum === checkoutStep;
    const numClass   = isComplete ? 'complete' : isActive ? 'active' : '';
    const lblClass   = isActive ? 'active' : '';

    return `
      ${index > 0 ? '<div class="step-connector"></div>' : ''}
      <div class="checkout-step">
        <div class="step-number ${numClass}">${isComplete ? '✓' : stepNum}</div>
        <div class="step-label ${lblClass}">${name}</div>
      </div>
    `;
  }).join('');

  let formHTML = '';

  if (checkoutStep === 1) {
    formHTML = `
      <div class="form-block">
        <div class="form-block-title">📦 Shipping Details</div>
        <div class="form-grid">
          <div class="form-field">
            <label class="form-label">First Name</label>
            <input class="form-input" placeholder="Jane">
          </div>
          <div class="form-field">
            <label class="form-label">Last Name</label>
            <input class="form-input" placeholder="Smith">
          </div>
          <div class="form-field full">
            <label class="form-label">Email</label>
            <input class="form-input" type="email" placeholder="jane@email.com">
          </div>
          <div class="form-field full">
            <label class="form-label">Phone</label>
            <input class="form-input" placeholder="+1 (555) 000-0000">
          </div>
          <div class="form-field full">
            <label class="form-label">Address</label>
            <input class="form-input" placeholder="123 Main Street">
          </div>
          <div class="form-field">
            <label class="form-label">City</label>
            <input class="form-input" placeholder="New York">
          </div>
          <div class="form-field">
            <label class="form-label">ZIP Code</label>
            <input class="form-input" placeholder="10001">
          </div>
          <div class="form-field full">
            <label class="form-label">Country</label>
            <select class="form-input">
              <option>United States</option>
              <option selected>Philippines</option>
              <option>United Kingdom</option>
              <option>Canada</option>
              <option>Australia</option>
            </select>
          </div>
        </div>
      </div>

      <div class="form-block">
        <div class="form-block-title">🚚 Delivery Method</div>
        ${[
          ['standard',  'Standard',  '5–7 business days', 'FREE'],
          ['express',   'Express',   '2–3 business days', '$9.99'],
          ['overnight', 'Overnight', 'Next business day',  '$24.99'],
        ].map(([value, label, duration, price]) => `
          <label class="delivery-option">
            <input type="radio" name="delivery" value="${value}" style="accent-color: var(--accent)">
            <div>
              <div class="delivery-option-name">${label}</div>
              <div class="delivery-option-desc">${duration}</div>
            </div>
            <span class="delivery-option-price">${price}</span>
          </label>
        `).join('')}
      </div>
    `;

  } else if (checkoutStep === 2) {
    formHTML = `
      <div class="form-block">
        <div class="form-block-title">💳 Payment Details</div>
        <div class="form-grid">
          <div class="form-field full">
            <label class="form-label">Card Number</label>
            <input class="form-input font-mono" placeholder="4242 4242 4242 4242" maxlength="19"
                   oninput="this.value = this.value.replace(/[^0-9]/g,'').replace(/(.{4})/g,'$1 ').trim()">
          </div>
          <div class="form-field full">
            <label class="form-label">Cardholder Name</label>
            <input class="form-input" placeholder="JANE SMITH">
          </div>
          <div class="form-field">
            <label class="form-label">Expiry</label>
            <input class="form-input font-mono" placeholder="MM/YY" maxlength="5">
          </div>
          <div class="form-field">
            <label class="form-label">CVV</label>
            <input class="form-input font-mono" placeholder="•••" maxlength="3" type="password">
          </div>
        </div>
        <div class="payment-logos">VISA · Mastercard · AMEX · PayPal</div>
      </div>
    `;

  } else {
    // Step 3: Review
    formHTML = `
      <div class="form-block">
        <div class="form-block-title">📋 Review Your Order</div>
        ${cart.map(item => `
          <div class="review-item">
            <div class="review-item-thumb">
              <img src="${item.image}" alt="${item.name}">
            </div>
            <div>
              <div class="review-item-name">${item.name}</div>
              <div class="review-item-qty">Qty: ${item.qty}</div>
            </div>
            <span class="review-item-total">${formatPrice(item.price * item.qty)}</span>
          </div>
        `).join('')}
      </div>
    `;
  }

  document.getElementById('page-checkout').innerHTML = `
    <div class="checkout-page">

      <div class="checkout-steps">${stepsHTML}</div>

      <div class="checkout-layout">

        <!-- Form area -->
        <div>
          ${formHTML}
          <div class="checkout-nav">
            ${checkoutStep > 1
              ? `<button class="btn-small outlined" onclick="checkoutStep--; renderCheckout()">← Back</button>`
              : `<button class="btn-small outlined" onclick="showPage('cart')">← Cart</button>`
            }
            ${checkoutStep < 3
              ? `<button class="btn-small filled" onclick="checkoutStep++; renderCheckout()">Continue →</button>`
              : `<button class="btn-small filled" onclick="placeOrder()">Place Order ✦</button>`
            }
          </div>
        </div>

        <!-- Order summary (sidebar) -->
        <div class="order-summary" style="height: fit-content">
          <div class="order-summary-title">Summary</div>
          ${cart.map(item => `
            <div class="summary-row">
              <span class="summary-row-label">${item.name.split(' ').slice(0, 2).join(' ')} ×${item.qty}</span>
              <span>${formatPrice(item.price * item.qty)}</span>
            </div>
          `).join('')}
          <div class="divider"></div>
          ${discount > 0 ? `
            <div class="summary-row">
              <span class="summary-row-label">Discount</span>
              <span class="text-green">-${formatPrice(discount)}</span>
            </div>
          ` : ''}
          <div class="summary-row">
            <span class="summary-row-label">Shipping</span>
            <span>${shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
          </div>
          <div class="summary-row summary-total">
            <span>Total</span>
            <span>${formatPrice(total)}</span>
          </div>
        </div>

      </div>
    </div>
  `;
}

function placeOrder() {
  const newOrder = {
    id:     'CTF-2025-0' + Math.floor(Math.random() * 900 + 100),
    date:   new Date().toISOString().split('T')[0],
    total:  cartSubtotal() - (couponApplied ? cartSubtotal() * 0.2 : 0) + (cartSubtotal() >= 2500 ? 0 : 200),
    status: 'processing',
    step:   1,
    userId: currentUser ? currentUser.id : null, // tag with user so profile only shows their orders
    items:  cart.map(item => ({ id: item.id, qty: item.qty })),
  };

  ORDERS.unshift(newOrder);

  // Reset state
  cart          = [];
  couponApplied = false;
  checkoutStep  = 1;
  saveCart();
  updateCartBadge();

  showToast('Order placed! 🎉', 'success');
  setTimeout(() => showPage('orders'), 500);
}



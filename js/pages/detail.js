/* ============================================
   PRODUCT DETAIL PAGE
============================================ */

function showDetail(productId) {
  const product = getProduct(productId);
  if (!product) return;

  detailQuantity = 1;

  const discountPercent = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : null;

  const stockLabel = product.stock > 10 ? 'In Stock'
    : product.stock > 0                  ? `Only ${product.stock} left`
    : 'Out of Stock';

  document.getElementById('page-detail').innerHTML = `
    <div class="detail-page">

      <button class="back-button" onclick="goBack()">← Back</button>

      <div class="detail-grid">

        <!-- Product image -->
        <div class="detail-image-box">
          <img src="${product.image}" alt="${product.name}">
        </div>

        <!-- Product info -->
        <div class="detail-info">
          <div class="detail-brand">${product.brand} · ${product.category}</div>
          <h1 class="detail-name">${product.name}</h1>

          <div class="product-rating">
            <span class="star-icons" style="font-size: .85rem">${starIcons(product.rating)}</span>
            <span style="font-size: .8rem; color: var(--text-2)">${product.rating} · ${product.reviews.toLocaleString()} reviews</span>
          </div>

          <div class="detail-price-row">
            <div class="detail-price">${formatPrice(product.price)}</div>
            ${product.oldPrice ? `
              <span class="detail-old-price">${formatPrice(product.oldPrice)}</span>
              <span class="detail-discount-badge">${discountPercent}% OFF</span>
            ` : ''}
          </div>

          <p class="detail-desc">${product.description}</p>

          <div class="detail-specs">
            <div class="spec-item">
              <span class="spec-label">SKU: </span>
              <span class="spec-value font-mono">${product.sku}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Brand: </span>
              <span class="spec-value">${product.brand}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Stock: </span>
              <span class="spec-value ${product.stock < 10 ? 'spec-low-stock' : ''}">${stockLabel}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Shipping: </span>
              <span class="spec-value">${product.price >= 2500 ? 'Free 2–5 days' : '₱200'}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Returns: </span>
              <span class="spec-value">Free 30 days</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Warranty: </span>
              <span class="spec-value">1 Year</span>
            </div>
          </div>

          <div class="detail-actions">
            <div class="qty-stepper">
              <button onclick="changeDetailQuantity(-1)">−</button>
              <span id="detail-qty">1</span>
              <button onclick="changeDetailQuantity(1)">+</button>
            </div>
            <button class="btn-small filled" onclick="addDetailItemToCart(${product.id})">Add to Cart</button>
            <button class="btn-small outlined" onclick="showPage('cart')">View Cart</button>
          </div>
        </div>

      </div>

      <!-- AI Recommendations -->
      <div class="ai-recs-section">
        <div class="ai-recs-header">
          <h3 class="ai-recs-title">You May Also Like</h3>
          <span class="ai-badge">✦ AI Picks</span>
        </div>
        <div class="ai-recs-grid" id="ai-recommendations">
          <div class="ai-loading">
            <div class="spinner"></div>
            Getting AI recommendations…
          </div>
        </div>
      </div>

      <!-- Customer Reviews -->
      ${renderReviewsSection(product.id)}

    </div>
  `;

  showPage('detail');
  loadAIRecommendations(product);
}

function changeDetailQuantity(delta) {
  detailQuantity = Math.max(1, detailQuantity + delta);
  const el = document.getElementById('detail-qty');
  if (el) el.textContent = detailQuantity;
}

function addDetailItemToCart(productId) {
  for (let i = 0; i < detailQuantity; i++) {
    addToCart(productId, false);
  }
  showToast(`Added ${detailQuantity}× to cart ✓`, 'success');
  detailQuantity = 1;
}

/** Call the Anthropic API to get AI product recommendations */
async function loadAIRecommendations(currentProduct) {
  const container = document.getElementById('ai-recommendations');
  if (!container) return;

  try {
    const otherProducts = PRODUCTS
      .filter(p => p.id !== currentProduct.id)
      .map(p => ({ id: p.id, name: p.name, brand: p.brand, category: p.category, price: p.price, rating: p.rating }));

    const prompt = `
      You are the recommendation engine for Cartify, an e-commerce store.
      A customer is viewing: "${currentProduct.name}" (${currentProduct.brand}, ${currentProduct.category}, ₱${currentProduct.price}).

      Available products: ${JSON.stringify(otherProducts)}

      Return ONLY a JSON array of exactly 4 product IDs that best complement or relate to this item.
      Consider brand affinity, use case, and price range.
      Format: [id1, id2, id3, id4]
    `;

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 80,
        messages: [{ role: "user", content: prompt }]
      })
    });

    const data      = await response.json();
    const textBlock = data.content?.find(b => b.type === 'text')?.text || '[]';
    const ids       = JSON.parse(textBlock.replace(/```json?|```/g, '').trim());
    const recs      = ids.map(id => getProduct(id)).filter(Boolean).slice(0, 4);

    if (!recs.length) throw new Error('No recommendations returned');

    if (!document.getElementById('ai-recommendations')) return;
    document.getElementById('ai-recommendations').innerHTML = recs.map(p => renderProductCard(p)).join('');

  } catch {
    // Fallback: show same-category items, topped up with other products
    const sameCat  = PRODUCTS.filter(p => p.id !== currentProduct.id && p.category === currentProduct.category).slice(0, 2);
    const diffCat  = PRODUCTS.filter(p => p.id !== currentProduct.id && p.category !== currentProduct.category).slice(0, 2);
    const fallback = [...sameCat, ...diffCat].slice(0, 4);

    if (!document.getElementById('ai-recommendations')) return;
    document.getElementById('ai-recommendations').innerHTML = fallback.map(p => renderProductCard(p)).join('');
  }
}



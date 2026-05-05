/* ============================================
   HOME PAGE
============================================ */

function renderHome() {
  const categories    = [...new Set(PRODUCTS.map(p => p.category))];
  const featuredItems = PRODUCTS.filter(p => p.badge).slice(0, 8);
  const trendingItems = [...PRODUCTS].sort((a, b) => b.reviews - a.reviews).slice(0, 4);
  const newArrivals   = PRODUCTS.filter(p => p.badge === 'new').slice(0, 4);
  const brands        = [...new Set(PRODUCTS.map(p => p.brand))];
  const saleEndTime   = new Date(Date.now() + 47 * 3600 * 1000 + 23 * 60 * 1000);

  const heroProducts  = [PRODUCTS[2], PRODUCTS[0], PRODUCTS[6]]; // MacBook, AirPods, Nike

  const catConfig = {
    Electronics: { emoji: '💻', color: '#4f6ef7' },
    Shoes:       { emoji: '👟', color: '#f5a623' },
    Clothing:    { emoji: '👕', color: '#22d3a0' },
    Beauty:      { emoji: '✨', color: '#f472b6' },
    Home:        { emoji: '🏠', color: '#a78bfa' },
    Sports:      { emoji: '🏃', color: '#60a5fa' },
  };

  document.getElementById('page-home').innerHTML = `

    <!-- ══════════════════════════════════════
         HERO
    ══════════════════════════════════════ -->
    <section class="h-hero">

      <!-- Decorative background -->
      <div class="h-hero-bg" aria-hidden="true">
        <div class="h-orb h-orb-1"></div>
        <div class="h-orb h-orb-2"></div>
        <div class="h-orb h-orb-3"></div>
        <div class="h-grid"></div>
      </div>

      <div class="h-hero-inner">

        <!-- Left copy -->
        <div class="h-hero-copy">

          <div class="h-eyebrow">
            <span class="h-live-dot"></span>
            36 Products · AI-Powered · Free Returns
          </div>

          <h1 class="h-hero-title">
            Shop Smarter.<br>
            <span class="h-title-gradient">Live Better.</span>
          </h1>

          <p class="h-hero-sub">
            Apple, Nike, Sony, Dyson &amp; 20 more top brands —
            with AI recommendations tailored just for you.
          </p>

          <div class="h-hero-btns">
            <button class="h-btn-solid" onclick="showPage('shop')">
              Shop Now
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor"
                      stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
            <button class="h-btn-outline" onclick="showPage('orders')">
              Track Orders
            </button>
          </div>

          <!-- Stats bar -->
          <div class="h-stats-bar">
            ${[
              { n: '36',   l: 'Products'       },
              { n: '4.8★', l: 'Avg. Rating'    },
              { n: 'Free', l: 'Shipping ₱2,500+'},
              { n: '30d',  l: 'Free Returns'    },
            ].map((s, i) => `
              ${i > 0 ? '<div class="h-stat-sep"></div>' : ''}
              <div class="h-stat">
                <span class="h-stat-n">${s.n}</span>
                <span class="h-stat-l">${s.l}</span>
              </div>
            `).join('')}
          </div>

        </div>

        <!-- Right: floating product cards -->
        <div class="h-hero-cards">
          ${heroProducts.map((p, i) => `
            <div class="h-pcard h-pcard-${i}" onclick="showDetail(${p.id})">
              <div class="h-pcard-img">
                <img src="${p.image}" alt="${p.name}" loading="lazy">
              </div>
              <div class="h-pcard-info">
                <div class="h-pcard-brand">${p.brand}</div>
                <div class="h-pcard-name">${p.name.split(' ').slice(0, 4).join(' ')}</div>
                <div class="h-pcard-price">${formatPrice(p.price)}</div>
              </div>
              ${p.badge ? `<span class="h-pcard-badge ${p.badge}">${p.badge}</span>` : ''}
            </div>
          `).join('')}
          <!-- Decorative blur blob behind cards -->
          <div class="h-cards-blob" aria-hidden="true"></div>
        </div>

      </div>
    </section>


    <!-- ══════════════════════════════════════
         CATEGORY STRIP
    ══════════════════════════════════════ -->
    <section class="h-section">

      <div class="h-section-hdr">
        <div>
          <p class="h-eyebrow-sm">Browse</p>
          <h2 class="h-section-title">Shop by Category</h2>
        </div>
        <button class="h-view-all" onclick="showPage('shop')">View all →</button>
      </div>

      <div class="h-cat-grid">
        ${categories.map(cat => {
          const cfg = catConfig[cat] || { emoji: '🛍', color: '#4f6ef7' };
          return `
            <div class="h-cat-card" onclick="filterByCategory('${cat}')"
                 style="--cat-color:${cfg.color}">
              <div class="h-cat-img">
                <img src="${CATEGORY_IMAGES[cat] || ''}" alt="${cat}" loading="lazy">
                <div class="h-cat-shade"></div>
              </div>
              <div class="h-cat-foot">
                <span class="h-cat-emoji">${cfg.emoji}</span>
                <div>
                  <div class="h-cat-name">${cat}</div>
                  <div class="h-cat-count">${PRODUCTS.filter(p => p.category === cat).length} items</div>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>

    </section>


    <!-- ══════════════════════════════════════
         FLASH SALE BANNER
    ══════════════════════════════════════ -->
    <div class="promo-banner" style="margin:0 2.5rem 0.5rem">
      <div class="promo-particles" aria-hidden="true">
        <span></span><span></span><span></span>
        <span></span><span></span><span></span>
      </div>
      <div class="promo-content">
        <div class="promo-eyebrow">
          <span class="promo-live-dot"></span>
          FLASH SALE · LIMITED TIME
        </div>
        <h2 class="promo-title">
          Up to <span class="promo-title-highlight">40% Off</span><br>Top Brands
        </h2>
        <div class="promo-subtitle">Deal ends in:</div>
        <div class="promo-countdown" id="countdown"></div>
        <div class="promo-code-row">
          <button class="promo-code" onclick="applyPromoCode()">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <rect x="1" y="4" width="10" height="7" rx="1.5"
                    stroke="currentColor" stroke-width="1.2"/>
              <path d="M4 4V3a2 2 0 014 0v1" stroke="currentColor" stroke-width="1.2"/>
            </svg>
            SAVE20
          </button>
          <span class="promo-code-hint">Click to apply at checkout</span>
        </div>
      </div>
      <div class="promo-cta">
        <div class="promo-discount-badge">20% OFF</div>
        <button class="promo-shop-btn" onclick="showPage('shop')">
          Shop the Sale
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor"
                  stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
        <span class="promo-cta-note">Free shipping on orders over ₱2,500</span>
      </div>
    </div>


    <!-- ══════════════════════════════════════
         FEATURED DEALS
    ══════════════════════════════════════ -->
    <section class="h-section">
      <div class="h-section-hdr">
        <div>
          <p class="h-eyebrow-sm">On Sale</p>
          <h2 class="h-section-title">Featured Deals</h2>
        </div>
        <button class="h-view-all" onclick="showPage('shop')">See all →</button>
      </div>
      <div class="product-grid">
        ${featuredItems.map(p => renderProductCard(p)).join('')}
      </div>
    </section>


    <!-- ══════════════════════════════════════
         WHY CARTIFY
    ══════════════════════════════════════ -->
    <section class="h-why">
      <div class="h-why-grid">
        ${[
          { icon:'🤖', title:'AI Recommendations',  body:'Claude AI picks products that genuinely match your taste and budget.' },
          { icon:'🚚', title:'Fast & Free Shipping', body:'Free delivery on orders over ₱2,500. Arrives in 2–5 business days.' },
          { icon:'🔄', title:'30-Day Free Returns',  body:'Changed your mind? Return anything within 30 days, no questions asked.' },
          { icon:'🔒', title:'Secure Checkout',      body:'Bank-level encryption. We never store your card details.' },
        ].map(f => `
          <div class="h-why-card">
            <div class="h-why-icon">${f.icon}</div>
            <div class="h-why-title">${f.title}</div>
            <div class="h-why-body">${f.body}</div>
          </div>
        `).join('')}
      </div>
    </section>


    <!-- ══════════════════════════════════════
         NEW ARRIVALS
    ══════════════════════════════════════ -->
    <section class="h-section" style="border-top:1px solid var(--border)">
      <div class="h-section-hdr">
        <div>
          <p class="h-eyebrow-sm">Just Landed</p>
          <h2 class="h-section-title">New Arrivals</h2>
        </div>
        <button class="h-view-all" onclick="showPage('shop')">See all →</button>
      </div>
      <div class="product-grid" style="grid-template-columns:repeat(4,1fr)">
        ${newArrivals.map(p => renderProductCard(p)).join('')}
      </div>
    </section>


    <!-- ══════════════════════════════════════
         TRENDING
    ══════════════════════════════════════ -->
    <section class="h-section" style="border-top:1px solid var(--border)">
      <div class="h-section-hdr">
        <div>
          <p class="h-eyebrow-sm">Most Popular</p>
          <h2 class="h-section-title">🔥 Trending Now</h2>
        </div>
        <button class="h-view-all" onclick="showPage('shop')">View all →</button>
      </div>
      <div class="product-grid" style="grid-template-columns:repeat(4,1fr)">
        ${trendingItems.map(p => renderProductCard(p)).join('')}
      </div>
    </section>


    <!-- ══════════════════════════════════════
         BRANDS
    ══════════════════════════════════════ -->
    <section class="h-brands">
      <p class="h-brands-label">Trusted by fans of</p>
      <div class="h-brands-wrap">
        ${brands.map(brand => `
          <button class="h-brand-chip"
            onclick="document.getElementById('search-input').value='${brand}';
                     showPage('shop'); setTimeout(applyFilters, 40)">
            ${brand}
          </button>
        `).join('')}
      </div>
    </section>

  `;

  startCountdown(saleEndTime);
}


/* ── Countdown timer ── */
function startCountdown(endTime) {
  function tick() {
    const el = document.getElementById('countdown');
    if (!el) return;
    const r   = Math.max(0, endTime - Date.now());
    const hrs = Math.floor(r / 3600000);
    const min = Math.floor((r % 3600000) / 60000);
    const sec = Math.floor((r % 60000) / 1000);
    el.innerHTML = [['HRS', hrs], ['MIN', min], ['SEC', sec]].map(([lbl, val], i) => `
      <div class="countdown-box">
        <span class="countdown-number">${String(val).padStart(2, '0')}</span>
        <span class="countdown-label">${lbl}</span>
      </div>
      ${i < 2 ? '<span class="countdown-sep">:</span>' : ''}
    `).join('');
    if (r > 0) setTimeout(tick, 1000);
  }
  tick();
}

function filterByCategory(category) {
  activeCategory = category;
  showPage('shop');
  setTimeout(applyFilters, 50);
}

function applyPromoCode() {
  couponApplied = true;
  showToast('Coupon SAVE20 ready at checkout ✓', 'success');
}

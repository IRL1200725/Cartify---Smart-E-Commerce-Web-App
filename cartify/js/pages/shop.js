/* ============================================
   SHOP PAGE
============================================ */

const PRODUCTS_PER_PAGE = 18;

function renderShop() {
  const categories = [...new Set(PRODUCTS.map(p => p.category))];
  const brands     = [...new Set(PRODUCTS.map(p => p.brand))];

  document.getElementById('page-shop').innerHTML = `
    <div class="shop-layout">

      <!-- Filter sidebar -->
      <aside class="filter-sidebar">

        <div>
          <div class="filter-heading">Category</div>
          <div class="filter-tags" id="category-filter-tags">
            <button class="filter-tag active" data-category="" onclick="toggleCategory(this)">All</button>
            ${categories.map(cat => `
              <button class="filter-tag ${activeCategory === cat ? 'active' : ''}"
                      data-category="${cat}" onclick="toggleCategory(this)">${cat}</button>
            `).join('')}
          </div>
        </div>

        <div>
          <div class="filter-heading">Max Price (₱)</div>
          <div class="price-range-wrap">
            <input type="range" min="0" max="80000" value="80000" id="price-range" oninput="applyFilters()">
            <div class="price-range-labels">
              <span>₱0</span>
              <span id="price-max-label">₱80,000</span>
            </div>
          </div>
        </div>

        <div>
          <div class="filter-heading">Sort By</div>
          <select class="sort-select" id="sort-select" onchange="applyFilters()">
            <option value="">Featured</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
            <option value="rating">Top Rated</option>
            <option value="popular">Most Popular</option>
          </select>
        </div>

        <div>
          <div class="filter-heading">Rating</div>
          <div class="filter-tags" id="rating-filter-tags">
            <button class="filter-tag active" data-rating="" onclick="toggleRating(this)">All</button>
            <button class="filter-tag" data-rating="4"   onclick="toggleRating(this)">★ 4+</button>
            <button class="filter-tag" data-rating="4.5" onclick="toggleRating(this)">★ 4.5+</button>
          </div>
        </div>

        <div>
          <div class="filter-heading">Brand</div>
          <div class="filter-tags">
            ${brands.map(brand => `
              <button class="filter-tag"
                onclick="document.getElementById('search-input').value = '${brand}'; applyFilters()">
                ${brand}
              </button>
            `).join('')}
          </div>
        </div>

      </aside>

      <!-- Products area -->
      <main class="products-area">
        <div class="products-area-header">
          <h2 class="products-area-title">All Products</h2>
          <span class="products-area-count" id="products-count"></span>
        </div>
        <div class="product-grid" id="product-grid"></div>
        <div class="pagination" id="pagination"></div>
      </main>

    </div>
  `;

  // Highlight the active category filter if one is set
  if (activeCategory) {
    const activeTag = document.querySelector(`#category-filter-tags [data-category="${activeCategory}"]`);
    if (activeTag) {
      document.querySelectorAll('#category-filter-tags .filter-tag').forEach(t => t.classList.remove('active'));
      activeTag.classList.add('active');
    }
  }

  applyFilters();
}

function toggleCategory(button) {
  document.querySelectorAll('#category-filter-tags .filter-tag').forEach(t => t.classList.remove('active'));
  button.classList.add('active');
  activeCategory = button.dataset.category || null;
  shopPage = 1; // reset to first page on filter change
  applyFilters();
}

function toggleRating(button) {
  document.querySelectorAll('#rating-filter-tags .filter-tag').forEach(t => t.classList.remove('active'));
  button.classList.add('active');
  activeRating = button.dataset.rating ? parseFloat(button.dataset.rating) : null;
  shopPage = 1;
  applyFilters();
}

function onSearchInput() {
  shopPage = 1;
  applyFilters();
}

function goToShopPage(page) {
  shopPage = page;
  applyFilters();
  // Scroll to top of product area, not the whole window
  document.querySelector('.products-area')?.scrollTo({ top: 0, behavior: 'smooth' });
}

function applyFilters() {
  const searchQuery = (document.getElementById('search-input')?.value || '').toLowerCase();
  const maxPrice    = parseFloat(document.getElementById('price-range')?.value || 80000);
  const sortBy      = document.getElementById('sort-select')?.value || '';

  // Update the displayed max price label
  const priceLabel = document.getElementById('price-max-label');
  if (priceLabel) priceLabel.textContent = '₱' + maxPrice.toLocaleString('en-PH');

  // Filter products
  let filtered = PRODUCTS.filter(product => {
    if (activeCategory && product.category !== activeCategory) return false;
    if (product.price > maxPrice)                              return false;
    if (activeRating   && product.rating < activeRating)       return false;
    if (searchQuery) {
      const matchesName     = product.name.toLowerCase().includes(searchQuery);
      const matchesBrand    = product.brand.toLowerCase().includes(searchQuery);
      const matchesCategory = product.category.toLowerCase().includes(searchQuery);
      if (!matchesName && !matchesBrand && !matchesCategory) return false;
    }
    return true;
  });

  // Sort
  if      (sortBy === 'price-asc')  filtered.sort((a, b) => a.price - b.price);
  else if (sortBy === 'price-desc') filtered.sort((a, b) => b.price - a.price);
  else if (sortBy === 'rating')     filtered.sort((a, b) => b.rating - a.rating);
  else if (sortBy === 'popular')    filtered.sort((a, b) => b.reviews - a.reviews);

  const totalProducts = filtered.length;
  const totalPages    = Math.ceil(totalProducts / PRODUCTS_PER_PAGE);

  // Clamp current page to valid range
  if (shopPage > totalPages) shopPage = Math.max(1, totalPages);

  // Slice to current page
  const start   = (shopPage - 1) * PRODUCTS_PER_PAGE;
  const pageItems = filtered.slice(start, start + PRODUCTS_PER_PAGE);

  const grid         = document.getElementById('product-grid');
  const countDisplay = document.getElementById('products-count');
  const pagination   = document.getElementById('pagination');

  if (!grid) return;

  // Update count label
  if (countDisplay) {
    const showing = pageItems.length;
    countDisplay.textContent = totalProducts > 0
      ? `Showing ${start + 1}–${start + showing} of ${totalProducts} products`
      : '';
  }

  // Render products or empty state
  if (pageItems.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <div class="no-results-icon">🔍</div>
        <p>No products match your filters</p>
      </div>
    `;
  } else {
    grid.innerHTML = pageItems.map(product => renderProductCard(product)).join('');
  }

  // Render pagination controls
  if (pagination) {
    renderPagination(pagination, shopPage, totalPages);
  }
}

function renderPagination(container, current, total) {
  if (total <= 1) {
    container.innerHTML = '';
    return;
  }

  // Build page number list: always show first, last, current ±1, with ellipsis gaps
  const pages = new Set([1, total, current, current - 1, current + 1].filter(p => p >= 1 && p <= total));
  const sorted = [...pages].sort((a, b) => a - b);

  let buttons = '';
  let prev    = null;

  for (const page of sorted) {
    // Insert ellipsis if there's a gap
    if (prev !== null && page - prev > 1) {
      buttons += `<span class="page-ellipsis">…</span>`;
    }
    buttons += `
      <button class="page-btn ${page === current ? 'active' : ''}" onclick="goToShopPage(${page})">
        ${page}
      </button>
    `;
    prev = page;
  }

  container.innerHTML = `
    <div class="pagination-inner">
      <button class="page-btn page-prev" onclick="goToShopPage(${current - 1})" ${current === 1 ? 'disabled' : ''}>
        ← Prev
      </button>
      ${buttons}
      <button class="page-btn page-next" onclick="goToShopPage(${current + 1})" ${current === total ? 'disabled' : ''}>
        Next →
      </button>
    </div>
  `;
}

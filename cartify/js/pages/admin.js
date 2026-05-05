/* ============================================
   ADMIN PAGE
============================================ */

function renderAdmin() {
  const navItems = [
    { id: 'overview',  label: '📊 Overview'  },
    { id: 'products',  label: '📦 Products'  },
    { id: 'orders',    label: '🧾 Orders'    },
    { id: 'analytics', label: '📈 Analytics' },
  ];

  document.getElementById('page-admin').innerHTML = `
    <div class="admin-layout">

      <aside class="admin-sidebar">
        <div class="admin-sidebar-heading">Dashboard</div>
        ${navItems.map(item => `
          <button class="admin-nav-btn ${activeAdminTab === item.id ? 'active' : ''}"
                  onclick="activeAdminTab = '${item.id}'; renderAdmin()">
            ${item.label}
          </button>
        `).join('')}
      </aside>

      <main class="admin-content" id="admin-content"></main>

    </div>
  `;

  renderAdminTab();
}

function renderAdminTab() {
  const content = document.getElementById('admin-content');
  if (!content) return;

  if      (activeAdminTab === 'overview')  renderAdminOverview(content);
  else if (activeAdminTab === 'products')  renderAdminProducts(content);
  else if (activeAdminTab === 'orders')    renderAdminOrders(content);
  else if (activeAdminTab === 'analytics') renderAdminAnalytics(content);
}

function renderAdminOverview(container) {
  const maxRevenue = Math.max(...MONTHLY_REVENUE);

  container.innerHTML = `
    <div class="admin-page-header">
      <h2>Overview</h2>
      <p>Real-time store performance</p>
    </div>

    <!-- KPI cards -->
    <div class="metrics-grid">
      <div class="metric-card revenue">
        <div class="metric-label">Total Revenue</div>
        <div class="metric-value text-accent">₱119.3M</div>
        <div class="metric-delta delta-up">↑ 23.4%</div>
      </div>
      <div class="metric-card orders">
        <div class="metric-label">Total Orders</div>
        <div class="metric-value text-green">14,820</div>
        <div class="metric-delta delta-up">↑ 18.7%</div>
      </div>
      <div class="metric-card customers">
        <div class="metric-label">Customers</div>
        <div class="metric-value" style="color: var(--yellow)">89,341</div>
        <div class="metric-delta delta-up">↑ 9.2%</div>
      </div>
      <div class="metric-card conversion">
        <div class="metric-label">Conversion</div>
        <div class="metric-value" style="color: #a78bfa">3.8%</div>
        <div class="metric-delta delta-down">↓ 0.2%</div>
      </div>
    </div>

    <!-- Charts -->
    <div class="charts-row">

      <!-- Revenue bar chart -->
      <div class="chart-box">
        <div class="chart-title">
          Monthly Revenue
          <span class="chart-subtitle">Last 12 months</span>
        </div>
        <div class="bar-chart">
          ${MONTHLY_REVENUE.map((value, index) => `
            <div class="bar"
                 style="height: ${(value / maxRevenue) * 85}%;
                        background: ${index === 11 ? 'var(--accent)' : 'rgba(79,110,247,.35)'}"
                 data-tooltip="₱${(value / 1000).toFixed(0)}K — ${MONTH_LABELS[index]}">
            </div>
          `).join('')}
        </div>
        <div class="bar-chart-labels">
          ${MONTH_LABELS.map(m => `<div class="bar-chart-label">${m}</div>`).join('')}
        </div>
      </div>

      <!-- Category pie -->
      <div class="chart-box">
        <div class="chart-title">By Category</div>
        <div class="pie-legend">
          ${CATEGORY_SALES.map(cat => `
            <div class="pie-legend-item">
              <div class="pie-dot" style="background: ${cat.color}"></div>
              <div class="pie-label">${cat.name}</div>
              <div class="pie-value">${cat.value}%</div>
            </div>
          `).join('')}
        </div>
        <div class="pie-bar">
          ${CATEGORY_SALES.map(cat => `
            <div style="width: ${cat.value}%; background: ${cat.color}"></div>
          `).join('')}
        </div>
      </div>

    </div>

    <!-- Recent orders table -->
    <div class="chart-box">
      <div class="chart-title">Recent Orders</div>
      <table class="data-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Date</th>
            <th>Items</th>
            <th>Total</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${ORDERS.slice(0, 5).map(order => `
            <tr>
              <td class="font-mono" style="font-size: .76rem">${order.id}</td>
              <td style="color: var(--text-2)">${order.date}</td>
              <td>${order.items.length} item${order.items.length !== 1 ? 's' : ''}</td>
              <td class="font-mono text-accent">${formatPrice(order.total)}</td>
              <td><span class="status-badge ${order.status}">${order.status}</span></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderAdminProducts(container) {
  container.innerHTML = `
    <div class="admin-page-header">
      <h2>Products</h2>
      <p>${PRODUCTS.length} products in catalog</p>
    </div>
    ${PRODUCTS.map(product => `
      <div class="admin-product-row">
        <div class="admin-product-thumb">
          <img src="${product.image}" alt="${product.name}">
        </div>
        <div style="flex: 1">
          <div class="admin-product-name">${product.name}</div>
          <div class="admin-product-meta ${product.stock < 10 ? 'low-stock' : ''}">
            ${product.brand} · ${product.category} · Stock: ${product.stock}${product.stock < 10 ? ' ⚠' : ''}
          </div>
        </div>
        <div style="font-size: .7rem; color: var(--text-3)">${product.category}</div>
        <div class="font-mono text-accent" style="min-width: 52px; text-align: right; font-size: .86rem">
          ${formatPrice(product.price)}
        </div>
        <div style="display: flex; align-items: center; gap: .22rem">
          <span style="color: var(--yellow); font-size: .7rem">★</span>
          <span style="font-size: .74rem; color: var(--text-2)">${product.rating}</span>
        </div>
        <button class="edit-btn" onclick="showToast('Product editor coming soon')">Edit</button>
      </div>
    `).join('')}
  `;
}

function renderAdminOrders(container) {
  container.innerHTML = `
    <div class="admin-page-header">
      <h2>All Orders</h2>
      <p>Manage and update orders</p>
    </div>
    ${ORDERS.map(order => `
      <div style="background: var(--surface); border: 1px solid var(--border);
                  border-radius: var(--radius-md); padding: 1.1rem; margin-bottom: .7rem">

        <div style="display: flex; align-items: center; justify-content: space-between;
                    flex-wrap: wrap; gap: .45rem; margin-bottom: .7rem">
          <div>
            <div class="order-id">${order.id}</div>
            <div class="order-date">📅 ${order.date}</div>
          </div>
          <span class="status-badge ${order.status}">${order.status}</span>
          <div class="font-mono text-accent" style="font-weight: 700">${formatPrice(order.total)}</div>
          <div style="display: flex; gap: .38rem">
            ${['processing', 'shipped', 'delivered'].map(status => `
              <button class="edit-btn" id="admin-order-btn-${order.id}-${status}"
                      style="${order.status === status ? 'border-color:var(--accent);color:var(--accent-2)' : ''}"
                      onclick="updateOrderStatus('${order.id}', '${status}')">
                ${status}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="order-chips">
          ${order.items.map(orderItem => {
            const product = getProduct(orderItem.id);
            if (!product) return '';
            return `
              <div class="order-chip">
                <div class="order-chip-image">
                  <img src="${product.image}" alt="${product.name}">
                </div>
                ${product.name.split(' ').slice(0, 3).join(' ')} ×${orderItem.qty}
              </div>
            `;
          }).join('')}
        </div>

      </div>
    `).join('')}
  `;
}

function renderAdminAnalytics(container) {
  const topProducts = [...PRODUCTS].sort((a, b) => (b.price * b.reviews) - (a.price * a.reviews));
  const maxRevenue  = topProducts[0].price * topProducts[0].reviews;
  const barColors   = ['var(--accent)', 'var(--green)', 'var(--yellow)', '#f472b6', '#a78bfa', '#60a5fa'];
  const weeklyTraffic = [18200, 24600, 21400, 33100, 28700, 41200, 38900, 51400];
  const maxTraffic  = Math.max(...weeklyTraffic);

  container.innerHTML = `
    <div class="admin-page-header">
      <h2>Analytics</h2>
      <p>Deep performance insights</p>
    </div>

    <div class="metrics-grid" style="grid-template-columns: repeat(3, 1fr)">
      <div class="metric-card revenue">
        <div class="metric-label">Avg. Order Value</div>
        <div class="metric-value text-accent">₱8,037</div>
        <div class="metric-delta delta-up">↑ 6.3%</div>
      </div>
      <div class="metric-card orders">
        <div class="metric-label">Cart Abandonment</div>
        <div class="metric-value text-green">61.2%</div>
        <div class="metric-delta delta-down">↑ 1.8%</div>
      </div>
      <div class="metric-card customers">
        <div class="metric-label">Return Customers</div>
        <div class="metric-value" style="color: var(--yellow)">42.1%</div>
        <div class="metric-delta delta-up">↑ 5.1%</div>
      </div>
    </div>

    <div class="charts-row">

      <!-- Traffic chart -->
      <div class="chart-box">
        <div class="chart-title">Weekly Traffic (Last 8 Weeks)</div>
        <div class="bar-chart" style="height: 95px">
          ${weeklyTraffic.map((value, index) => `
            <div class="bar"
                 style="height: ${(value / maxTraffic) * 95}%;
                        background: rgba(34,211,160,${index === weeklyTraffic.length - 1 ? 1 : 0.42})"
                 data-tooltip="${value.toLocaleString()} visitors">
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Traffic sources pie -->
      <div class="chart-box">
        <div class="chart-title">Traffic Sources</div>
        <div class="pie-legend">
          ${[
            ['Organic',  38, 'var(--green)'],
            ['Direct',   26, 'var(--accent-2)'],
            ['Social',   20, '#f472b6'],
            ['Email',    11, 'var(--yellow)'],
            ['Referral',  5, '#a78bfa'],
          ].map(([name, value, color]) => `
            <div class="pie-legend-item">
              <div class="pie-dot" style="background: ${color}"></div>
              <div class="pie-label">${name}</div>
              <div class="pie-value">${value}%</div>
            </div>
          `).join('')}
        </div>
      </div>

    </div>

    <!-- Top products by revenue -->
    <div class="chart-box">
      <div class="chart-title" style="margin-bottom: .9rem">Top Products by Revenue</div>
      ${topProducts.slice(0, 6).map((product, index) => {
        const revenue = product.price * product.reviews;
        return `
          <div style="display: flex; align-items: center; gap: .75rem; margin-bottom: .8rem">
            <div style="flex-shrink: 0; width: 32px; height: 32px;
                        border-radius: var(--radius-sm); overflow: hidden; background: var(--surface-2)">
              <img src="${product.image}" alt="${product.name}">
            </div>
            <div style="flex: 1">
              <div style="display: flex; justify-content: space-between; font-size: .8rem; margin-bottom: .28rem">
                <span>${product.name.split(' ').slice(0, 4).join(' ')}</span>
                <span class="font-mono text-accent">${formatPrice(revenue)}</span>
              </div>
              <div class="revenue-bar-track">
                <div class="revenue-bar-fill"
                     style="width: ${(revenue / maxRevenue) * 100}%; background: ${barColors[index]}">
                </div>
              </div>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function updateOrderStatus(orderId, newStatus) {
  const order = ORDERS.find(o => o.id === orderId);
  if (!order) return;

  order.status = newStatus;
  order.step   = newStatus === 'processing' ? 2 : newStatus === 'shipped' ? 3 : 4;

  showToast(`Order ${orderId} → ${newStatus}`, 'success');
  renderAdmin(); // re-render to reflect the change
}



/* ============================================
   ORDERS PAGE
============================================ */

function renderOrders() {
  document.getElementById('page-orders').innerHTML = `
    <div class="orders-page">
      <h1 class="page-title">Order History</h1>
      ${ORDERS.map(order => renderOrderCard(order)).join('')}
    </div>
  `;
}

function renderOrderCard(order) {
  const progressPercent = (order.step / (ORDER_STEPS.length - 1)) * 100;

  const stepsHTML = ORDER_STEPS.map((stepName, index) => {
    const isComplete = index < order.step;
    const isActive   = index === order.step;
    const dotClass   = isComplete ? 'complete' : isActive ? 'active' : '';
    const lblClass   = isActive ? 'active' : '';
    const dotContent = isComplete ? '✓' : isActive ? '●' : '○';

    return `
      <div class="tracker-step">
        <div class="tracker-dot ${dotClass}">${dotContent}</div>
        <div class="tracker-label ${lblClass}">${stepName}</div>
      </div>
    `;
  }).join('');

  const chipsHTML = order.items.map(orderItem => {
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
  }).join('');

  const formattedDate = new Date(order.date).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric'
  });

  return `
    <div class="order-card">

      <div class="order-card-header">
        <div>
          <div class="order-id">${order.id}</div>
          <div class="order-date">${formattedDate}</div>
        </div>
        <span class="status-badge ${order.status}">
          ${order.status.charAt(0).toUpperCase() + order.status.slice(1)}
        </span>
        <div class="order-total">${formatPrice(order.total)}</div>
      </div>

      <div class="order-tracker">
        <div class="tracker-bg-line"></div>
        <div class="tracker-progress-line" style="width: ${progressPercent}%"></div>
        <div class="tracker-steps">${stepsHTML}</div>
      </div>

      <div class="order-chips">${chipsHTML}</div>

    </div>
  `;
}



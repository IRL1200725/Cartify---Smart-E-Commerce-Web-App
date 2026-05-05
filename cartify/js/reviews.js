/* ============================================
   REVIEWS & FEEDBACK
============================================ */

// Seed some demo reviews so the page isn't empty
(function seedDemoReviews() {
  if (Object.keys(reviews).length > 0) return; // already seeded

  const demoReviews = {
    1: [
      { id:"r1", userId:"demo", name:"Maria Santos",    rating:5, title:"Best earbuds I ever had!",     body:"The noise cancellation is absolutely incredible. I use these daily for work calls and commuting. Battery life is amazing too.",        date:"2025-01-15", helpful:24 },
      { id:"r2", userId:"demo", name:"Juan dela Cruz",  rating:4, title:"Great sound, slightly pricey", body:"Sound quality is top-notch and the ANC works very well. Comfortable to wear for long hours. Only wish they were a bit cheaper.",      date:"2025-02-03", helpful:18 },
      { id:"r3", userId:"demo", name:"Anna Reyes",      rating:5, title:"Worth every peso!",            body:"My husband bought these for me as a gift and I love them. Seamless connection with my iPhone and the transparency mode is natural.", date:"2025-02-20", helpful:12 },
    ],
    2: [
      { id:"r4", userId:"demo", name:"Carlos Mendoza",  rating:5, title:"Incredible noise cancellation", body:"Blocked out the noise of a 4-hour flight completely. The Speak-to-Chat feature is genuinely useful. Build quality feels premium.",   date:"2025-01-28", helpful:31 },
      { id:"r5", userId:"demo", name:"Luz Garcia",      rating:4, title:"Great headphones overall",      body:"Very comfortable and the ANC is among the best. Multi-device pairing works well. Wish the case was more compact.",                  date:"2025-02-10", helpful:9  },
    ],
    7: [
      { id:"r6", userId:"demo", name:"Paolo Villanueva", rating:5, title:"A timeless classic",           body:"These never go out of style. All-white colorway goes with everything. Comfortable right out of the box. Will definitely buy again.", date:"2024-12-05", helpful:42 },
    ],
    13: [
      { id:"r7", userId:"demo", name:"Trisha Ocampo",   rating:5, title:"Flawless coverage",            body:"This foundation gives my skin such a smooth, natural look. Lasts all day even in Manila humidity. Matches my NC25 shade perfectly.", date:"2025-01-10", helpful:55 },
      { id:"r8", userId:"demo", name:"Bea Navarro",     rating:4, title:"Good but oxidizes slightly",   body:"Love the coverage and the finish. It does oxidize a tiny bit after a few hours so go a shade lighter. Still my go-to foundation.",   date:"2025-02-14", helpful:27 },
    ],
  };

  Object.assign(reviews, demoReviews);
  saveReviews();
})();


// ─────────────────────────────────────────
// RENDER REVIEWS SECTION
// ─────────────────────────────────────────

function renderReviewsSection(productId) {
  const list = getProductReviews(productId);
  const avg  = reviewAverage(productId);

  // Rating distribution
  const dist = [5,4,3,2,1].map(n => ({
    star: n,
    count: list.filter(r => r.rating === n).length,
  }));
  const maxCount = Math.max(...dist.map(d => d.count), 1);

  const canReview = isLoggedIn() && !list.find(r => r.userId === currentUser?.id);

  return `
    <div class="reviews-section" id="reviews-section">

      <div class="reviews-header">
        <h3 class="reviews-title">Customer Reviews</h3>
        ${canReview
          ? `<button class="btn-small filled" onclick="openReviewForm(${productId})">Write a Review</button>`
          : isLoggedIn()
            ? `<span style="font-size:.8rem;color:var(--text-2)">You've already reviewed this product</span>`
            : `<button class="btn-small outlined" onclick="showPage('login')">Log in to Review</button>`
        }
      </div>

      ${list.length > 0 ? `
        <!-- Summary row -->
        <div class="reviews-summary">
          <div class="reviews-big-score">
            <div class="reviews-avg">${avg}</div>
            <div class="reviews-stars-big">${starIcons(parseFloat(avg))}</div>
            <div class="reviews-total">${list.length} review${list.length !== 1 ? 's' : ''}</div>
          </div>
          <div class="reviews-dist">
            ${dist.map(d => `
              <div class="dist-row">
                <span class="dist-label">${d.star}★</span>
                <div class="dist-bar-track">
                  <div class="dist-bar-fill" style="width:${(d.count/maxCount)*100}%"></div>
                </div>
                <span class="dist-count">${d.count}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Individual reviews -->
        <div class="reviews-list" id="reviews-list-${productId}">
          ${list.map(r => renderReviewCard(r, productId)).join('')}
        </div>
      ` : `
        <div class="reviews-empty">
          <div style="font-size:2.5rem;opacity:.2;margin-bottom:.75rem">💬</div>
          <p>No reviews yet. Be the first to share your experience!</p>
        </div>
      `}

      <!-- Write review form (hidden until opened) -->
      <div class="review-form-wrap" id="review-form-${productId}" style="display:none">
        ${renderReviewForm(productId)}
      </div>

    </div>
  `;
}

function renderReviewCard(r, productId) {
  const isOwn = isLoggedIn() && r.userId === currentUser?.id;
  return `
    <div class="review-card" id="review-${r.id}">
      <div class="review-card-header">
        <div class="review-avatar">${r.name.charAt(0)}</div>
        <div class="review-meta">
          <div class="review-name">${r.name}</div>
          <div class="review-date">${new Date(r.date).toLocaleDateString('en-PH', { year:'numeric', month:'short', day:'numeric' })}</div>
        </div>
        <div class="review-stars">${starIcons(r.rating)}</div>
      </div>
      <div class="review-title">${r.title}</div>
      <p class="review-body">${r.body}</p>
      <div class="review-footer">
        <button class="review-helpful" onclick="markHelpful('${r.id}', ${productId})">
          👍 Helpful (${r.helpful})
        </button>
        ${isOwn ? `<button class="review-delete" onclick="deleteReview('${r.id}', ${productId})">Delete</button>` : ''}
      </div>
    </div>
  `;
}

function renderReviewForm(productId) {
  return `
    <div class="review-form">
      <h4 class="review-form-title">Write Your Review</h4>

      <div class="auth-field">
        <label class="auth-label">Your Rating</label>
        <div class="star-rating-input" id="star-input-${productId}">
          ${[5,4,3,2,1].map(n => `
            <label class="star-input-label">
              <input type="radio" name="new-rating-${productId}" value="${n}">
              <span>★</span>
            </label>
          `).join('')}
        </div>
      </div>

      <div class="auth-field">
        <label class="auth-label">Review Title</label>
        <input class="auth-input" id="rv-title-${productId}" placeholder="Summarise your experience">
      </div>

      <div class="auth-field">
        <label class="auth-label">Your Review</label>
        <textarea class="auth-input" id="rv-body-${productId}" rows="4"
          placeholder="What did you like or dislike? How does it perform?"
          style="resize:vertical;min-height:90px"></textarea>
      </div>

      <div id="rv-error-${productId}" class="auth-error" style="display:none"></div>

      <div style="display:flex;gap:.65rem;margin-top:.5rem">
        <button class="btn-small filled" onclick="submitReview(${productId})">Submit Review</button>
        <button class="btn-small outlined" onclick="closeReviewForm(${productId})">Cancel</button>
      </div>
    </div>
  `;
}


// ─────────────────────────────────────────
// REVIEW ACTIONS
// ─────────────────────────────────────────

function openReviewForm(productId) {
  if (!isLoggedIn()) { showPage('login'); return; }
  const form = document.getElementById(`review-form-${productId}`);
  if (form) {
    form.style.display = 'block';
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function closeReviewForm(productId) {
  const form = document.getElementById(`review-form-${productId}`);
  if (form) form.style.display = 'none';
}

function submitReview(productId) {
  const ratingEl = document.querySelector(`input[name="new-rating-${productId}"]:checked`);
  const title    = document.getElementById(`rv-title-${productId}`)?.value.trim();
  const body     = document.getElementById(`rv-body-${productId}`)?.value.trim();
  const errEl    = document.getElementById(`rv-error-${productId}`);

  if (!ratingEl)         { errEl.textContent = 'Please select a star rating.';   errEl.style.display='block'; return; }
  if (!title)            { errEl.textContent = 'Please add a review title.';      errEl.style.display='block'; return; }
  if (body.length < 20)  { errEl.textContent = 'Review must be at least 20 characters.'; errEl.style.display='block'; return; }

  const newReview = {
    id:      'r-' + Date.now(),
    userId:  currentUser.id,
    name:    `${currentUser.firstName} ${currentUser.lastName}`,
    rating:  parseInt(ratingEl.value),
    title,
    body,
    date:    new Date().toISOString().split('T')[0],
    helpful: 0,
  };

  if (!reviews[productId]) reviews[productId] = [];
  reviews[productId].unshift(newReview);
  saveReviews();

  // Re-render the whole reviews section in-place
  const section = document.getElementById('reviews-section');
  if (section) section.outerHTML = renderReviewsSection(productId);

  showToast('Review submitted! Thank you. 🌟', 'success');
}

function markHelpful(reviewId, productId) {
  const list = reviews[productId];
  if (!list) return;
  const r = list.find(r => r.id === reviewId);
  if (!r) return;
  r.helpful++;
  saveReviews();
  const btn = document.querySelector(`#review-${reviewId} .review-helpful`);
  if (btn) btn.textContent = `👍 Helpful (${r.helpful})`;
}

function deleteReview(reviewId, productId) {
  if (!confirm('Delete your review?')) return;
  reviews[productId] = (reviews[productId] || []).filter(r => r.id !== reviewId);
  saveReviews();
  const section = document.getElementById('reviews-section');
  if (section) section.outerHTML = renderReviewsSection(productId);
  showToast('Review deleted.', '');
}

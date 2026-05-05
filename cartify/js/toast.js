/* ============================================
   TOAST NOTIFICATIONS
============================================ */

function showToast(message, type = '') {
  const toast = document.createElement('div');
  toast.className = 'toast' + (type === 'success' ? ' success' : type === 'error' ? ' error' : '');
  toast.textContent = message;

  document.getElementById('toast-container').appendChild(toast);

  // Fade out then remove
  setTimeout(() => { toast.style.opacity = '0'; }, 2700);
  setTimeout(() => { toast.remove(); }, 3000);
}



/* ============================================================
   auth.js — Login, Register, Forgot Password,
             Reset Password, Profile, Wishlist
   
   All account operations talk to the backend server at:
   http://localhost:3001/api/auth/...
   
   The frontend still falls back to localStorage when the
   server is unreachable (offline / not started), so the
   app always works — but email reset requires the server.
============================================================ */

const API = 'http://localhost:3001/api';

/* ── Token helpers ────────────────────────────────────────── */

function getAuthToken() {
  return localStorage.getItem('cartify-token');
}

function setAuthToken(token) {
  localStorage.setItem('cartify-token', token);
}

function clearAuthToken() {
  localStorage.removeItem('cartify-token');
}

function authHeaders() {
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${getAuthToken()}`,
  };
}

/**
 * Call the backend. Returns { data } on success or { error } on failure.
 * Falls back gracefully when the server is not running.
 */
async function apiCall(method, path, body) {
  try {
    const options = {
      method,
      headers: { 'Content-Type': 'application/json' },
    };
    if (body)                options.body    = JSON.stringify(body);
    if (getAuthToken())      options.headers['Authorization'] = `Bearer ${getAuthToken()}`;

    const res  = await fetch(`${API}${path}`, options);
    const data = await res.json();

    if (!res.ok) return { error: data.error || 'Something went wrong.' };
    return { data };
  } catch {
    // Server not running — fall back to localStorage auth
    return { serverDown: true };
  }
}


/* ─────────────────────────────────────────
   OVERLAY RENDERER
───────────────────────────────────────── */

function renderAuthOverlay(page) {
  document.getElementById('auth-overlay')?.remove();

  const overlay = document.createElement('div');
  overlay.id        = 'auth-overlay';
  overlay.className = 'auth-overlay';

  const pages = {
    'login':            renderLoginForm,
    'register':         renderRegisterForm,
    'forgot-password':  renderForgotForm,
    'reset-password':   renderResetPasswordForm,
    'profile':          renderProfilePage,
    'wishlist':         renderWishlistPage,
  };

  overlay.innerHTML = (pages[page] || (() => ''))();
  document.getElementById('app').appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add('visible'));
}

function closeAuthOverlay() {
  dismissAuthOverlay();
}


/* ─────────────────────────────────────────
   LOGIN
───────────────────────────────────────── */

function renderLoginForm() {
  return `
    <div class="auth-card">
      <button class="auth-close" onclick="closeAuthOverlay()">✕</button>
      ${cartifyLogo()}
      <h2 class="auth-title">Welcome back</h2>
      <p class="auth-subtitle">Log in to your Cartify account</p>
      <div id="auth-error" class="auth-error" style="display:none"></div>
      <div class="auth-form">
        <div class="auth-field">
          <label class="auth-label">Email address</label>
          <input class="auth-input" id="login-email" type="email" placeholder="you@email.com" autocomplete="email">
        </div>
        <div class="auth-field">
          <label class="auth-label">Password</label>
          <div class="auth-input-wrap">
            <input class="auth-input" id="login-password" type="password" placeholder="Enter your password" autocomplete="current-password">
            <button class="auth-eye" onclick="togglePasswordVisibility('login-password', this)" type="button">👁</button>
          </div>
        </div>
        <div class="auth-row">
          <label class="auth-check-label">
            <input type="checkbox" id="login-remember"> Remember me
          </label>
          <button class="auth-link" onclick="showPage('forgot-password')">Forgot password?</button>
        </div>
        <button class="auth-btn-primary" id="login-btn" onclick="handleLogin()">Log In</button>
        <div class="auth-divider"><span>or</span></div>
        <p class="auth-switch">
          Don't have an account?
          <button class="auth-link" onclick="showPage('register')">Sign up for free</button>
        </p>
      </div>
    </div>
  `;
}

async function handleLogin() {
  const email    = document.getElementById('login-email')?.value.trim().toLowerCase();
  const password = document.getElementById('login-password')?.value;
  if (!email || !password) { showAuthError('Please fill in all fields.'); return; }

  setAuthBtnLoading('login-btn', true);

  const { data, error, serverDown } = await apiCall('POST', '/auth/login', { email, password });

  setAuthBtnLoading('login-btn', false);

  if (serverDown) {
    // Fallback: check localStorage users
    const user = users.find(u => u.email === email && u.passwordHash === hashPassword(password));
    if (!user) { showAuthError('Incorrect email or password.'); return; }
    saveCurrentUser(user);
  } else if (error) {
    showAuthError(error); return;
  } else {
    setAuthToken(data.token);
    // Normalize server response to match localStorage shape
    saveCurrentUser(normalizeUser(data.user));
  }

  updateNavUser();
  closeAuthOverlay();
  showToast(`Welcome back, ${currentUser.firstName}! 👋`, 'success');
}


/* ─────────────────────────────────────────
   REGISTER
───────────────────────────────────────── */

function renderRegisterForm() {
  return `
    <div class="auth-card">
      <button class="auth-close" onclick="closeAuthOverlay()">✕</button>
      ${cartifyLogo()}
      <h2 class="auth-title">Create your account</h2>
      <p class="auth-subtitle">Join thousands of happy Cartify shoppers</p>
      <div id="auth-error" class="auth-error" style="display:none"></div>
      <div class="auth-form">
        <div class="auth-row-2">
          <div class="auth-field">
            <label class="auth-label">First Name</label>
            <input class="auth-input" id="reg-first" type="text" placeholder="Juan">
          </div>
          <div class="auth-field">
            <label class="auth-label">Last Name</label>
            <input class="auth-input" id="reg-last" type="text" placeholder="dela Cruz">
          </div>
        </div>
        <div class="auth-field">
          <label class="auth-label">Email address</label>
          <input class="auth-input" id="reg-email" type="email" placeholder="you@email.com">
        </div>
        <div class="auth-field">
          <label class="auth-label">Phone Number</label>
          <input class="auth-input" id="reg-phone" type="tel" placeholder="+63 917 123 4567">
        </div>
        <div class="auth-field">
          <label class="auth-label">Password</label>
          <div class="auth-input-wrap">
            <input class="auth-input" id="reg-password" type="password" placeholder="Min. 8 characters"
                   oninput="checkPasswordStrength(this.value)">
            <button class="auth-eye" onclick="togglePasswordVisibility('reg-password', this)" type="button">👁</button>
          </div>
          <div class="password-strength" id="pw-strength"></div>
        </div>
        <div class="auth-field">
          <label class="auth-label">Confirm Password</label>
          <input class="auth-input" id="reg-confirm" type="password" placeholder="Repeat your password">
        </div>
        <label class="auth-check-label">
          <input type="checkbox" id="reg-terms">
          I agree to the <button class="auth-link" type="button">Terms of Service</button> and
          <button class="auth-link" type="button">Privacy Policy</button>
        </label>
        <button class="auth-btn-primary" id="reg-btn" onclick="handleRegister()">Create Account</button>
        <div class="auth-divider"><span>or</span></div>
        <p class="auth-switch">
          Already have an account?
          <button class="auth-link" onclick="showPage('login')">Log in</button>
        </p>
      </div>
    </div>
  `;
}

async function handleRegister() {
  const firstName = document.getElementById('reg-first')?.value.trim();
  const lastName  = document.getElementById('reg-last')?.value.trim();
  const email     = document.getElementById('reg-email')?.value.trim().toLowerCase();
  const phone     = document.getElementById('reg-phone')?.value.trim();
  const password  = document.getElementById('reg-password')?.value;
  const confirm   = document.getElementById('reg-confirm')?.value;
  const terms     = document.getElementById('reg-terms')?.checked;

  if (!firstName || !lastName || !email || !password || !confirm) {
    showAuthError('Please fill in all required fields.'); return;
  }
  if (password.length < 8) { showAuthError('Password must be at least 8 characters.'); return; }
  if (password !== confirm) { showAuthError('Passwords do not match.'); return; }
  if (!terms)               { showAuthError('Please accept the Terms of Service.'); return; }

  setAuthBtnLoading('reg-btn', true);

  const { data, error, serverDown } = await apiCall('POST', '/auth/register', {
    firstName, lastName, email, phone, password,
  });

  setAuthBtnLoading('reg-btn', false);

  if (serverDown) {
    // Fallback: localStorage
    if (users.find(u => u.email === email)) { showAuthError('An account with this email already exists.'); return; }
    const newUser = {
      id: 'user-' + Date.now(), firstName, lastName, email,
      phone: phone || '', passwordHash: hashPassword(password),
      createdAt: new Date().toISOString(), address: '', city: '', country: 'Philippines',
    };
    users.push(newUser);
    saveUsers();
    saveCurrentUser(newUser);
  } else if (error) {
    showAuthError(error); return;
  } else {
    setAuthToken(data.token);
    saveCurrentUser(normalizeUser(data.user));
  }

  updateNavUser();
  closeAuthOverlay();
  showToast(`Welcome to Cartify, ${firstName}! 🎉`, 'success');
}

function checkPasswordStrength(value) {
  const el = document.getElementById('pw-strength');
  if (!el) return;
  if (!value) { el.innerHTML = ''; return; }
  let score = 0;
  if (value.length >= 8)           score++;
  if (/[A-Z]/.test(value))         score++;
  if (/[0-9]/.test(value))         score++;
  if (/[^A-Za-z0-9]/.test(value)) score++;
  const levels = [
    { label: 'Weak',   color: 'var(--red)' },
    { label: 'Fair',   color: 'var(--yellow)' },
    { label: 'Good',   color: '#60a5fa' },
    { label: 'Strong', color: 'var(--green)' },
  ];
  const { label, color } = levels[Math.min(score - 1, 3)] || levels[0];
  el.innerHTML = `
    <div class="pw-bars">
      ${[1,2,3,4].map(i => `<div class="pw-bar" style="background:${i<=score?color:'var(--border-2)'}"></div>`).join('')}
    </div>
    <span style="font-size:.72rem;color:${color}">${label}</span>
  `;
}


/* ─────────────────────────────────────────
   FORGOT PASSWORD
───────────────────────────────────────── */

function renderForgotForm() {
  return `
    <div class="auth-card">
      <button class="auth-close" onclick="closeAuthOverlay()">✕</button>
      ${cartifyLogo()}

      <div id="forgot-step-1">
        <h2 class="auth-title">Reset your password</h2>
        <p class="auth-subtitle">Enter your email and we'll send a reset link to your inbox.</p>
        <div id="auth-error" class="auth-error" style="display:none"></div>
        <div class="auth-form">
          <div class="auth-field">
            <label class="auth-label">Email address</label>
            <input class="auth-input" id="forgot-email" type="email" placeholder="you@email.com">
          </div>
          <button class="auth-btn-primary" id="forgot-btn" onclick="handleForgotPassword()">
            Send Reset Link
          </button>
          <p class="auth-switch" style="margin-top:.75rem">
            <button class="auth-link" onclick="showPage('login')">← Back to Login</button>
          </p>
        </div>
      </div>

      <!-- Step 2: success state -->
      <div id="forgot-step-2" style="display:none;text-align:center">
        <div style="font-size:3.5rem;margin-bottom:1rem">📧</div>
        <h2 class="auth-title">Check your inbox</h2>
        <p class="auth-subtitle" id="forgot-confirm-msg" style="margin-bottom:1.5rem">
          We sent a password reset link to your email.
        </p>
        <div class="auth-info-box">
          <strong>Didn't receive it?</strong> Check your spam folder,
          or make sure the server is running with your email settings
          configured in <code>server/.env</code>.
        </div>
        <button class="auth-btn-primary" style="margin-top:1.25rem" onclick="showPage('login')">
          Back to Login
        </button>
      </div>
    </div>
  `;
}

async function handleForgotPassword() {
  const email = document.getElementById('forgot-email')?.value.trim().toLowerCase();
  if (!email) { showAuthError('Please enter your email address.'); return; }

  setAuthBtnLoading('forgot-btn', true);

  const { error, serverDown } = await apiCall('POST', '/auth/forgot-password', { email });

  setAuthBtnLoading('forgot-btn', false);

  if (serverDown) {
    // Server not running — show instructions
    document.getElementById('forgot-step-1').style.display = 'none';
    document.getElementById('forgot-step-2').style.display = 'block';
    document.getElementById('forgot-confirm-msg').innerHTML = `
      <span style="color:var(--yellow)">⚠️ The backend server is not running.</span><br><br>
      To send real reset emails, start the server:<br>
      <code style="font-size:.78rem">cd server &amp;&amp; npm install &amp;&amp; npm start</code><br><br>
      Then fill in your email credentials in <code>server/.env</code>.
    `;
    return;
  }

  if (error) {
    showAuthError(error); return;
  }

  // Success
  document.getElementById('forgot-step-1').style.display = 'none';
  document.getElementById('forgot-step-2').style.display = 'block';
  document.getElementById('forgot-confirm-msg').textContent =
    `We sent a password reset link to ${email}. The link expires in 1 hour.`;
}


/* ─────────────────────────────────────────
   RESET PASSWORD (from email link)
───────────────────────────────────────── */

function renderResetPasswordForm() {
  // Extract token from URL hash: #reset-password?token=xxx
  const token = new URLSearchParams(window.location.hash.split('?')[1] || '').get('token');

  if (!token) {
    return `
      <div class="auth-card" style="text-align:center">
        <button class="auth-close" onclick="closeAuthOverlay()">✕</button>
        ${cartifyLogo()}
        <div style="font-size:3rem;margin-bottom:1rem">❌</div>
        <h2 class="auth-title">Invalid Link</h2>
        <p class="auth-subtitle">This reset link is missing a token. Please request a new one.</p>
        <button class="auth-btn-primary" style="margin-top:1rem" onclick="showPage('forgot-password')">
          Request New Link
        </button>
      </div>
    `;
  }

  return `
    <div class="auth-card">
      <button class="auth-close" onclick="closeAuthOverlay()">✕</button>
      ${cartifyLogo()}
      <h2 class="auth-title">Choose a new password</h2>
      <p class="auth-subtitle">Enter and confirm your new password below.</p>
      <div id="auth-error" class="auth-error" style="display:none"></div>
      <div id="reset-success" class="auth-success" style="display:none"></div>
      <div class="auth-form">
        <div class="auth-field">
          <label class="auth-label">New Password</label>
          <div class="auth-input-wrap">
            <input class="auth-input" id="reset-password" type="password" placeholder="Min. 8 characters"
                   oninput="checkPasswordStrength(this.value)">
            <button class="auth-eye" onclick="togglePasswordVisibility('reset-password', this)" type="button">👁</button>
          </div>
          <div class="password-strength" id="pw-strength"></div>
        </div>
        <div class="auth-field">
          <label class="auth-label">Confirm New Password</label>
          <input class="auth-input" id="reset-confirm" type="password" placeholder="Repeat new password">
        </div>
        <button class="auth-btn-primary" id="reset-btn" onclick="handleResetPassword('${token}')">
          Set New Password
        </button>
      </div>
    </div>
  `;
}

async function handleResetPassword(token) {
  const password = document.getElementById('reset-password')?.value;
  const confirm  = document.getElementById('reset-confirm')?.value;

  if (!password || !confirm) { showAuthError('Please fill in both fields.'); return; }
  if (password.length < 8)   { showAuthError('Password must be at least 8 characters.'); return; }
  if (password !== confirm)  { showAuthError('Passwords do not match.'); return; }

  setAuthBtnLoading('reset-btn', true);

  const { data, error, serverDown } = await apiCall('POST', '/auth/reset-password', { token, password });

  setAuthBtnLoading('reset-btn', false);

  if (serverDown) { showAuthError('Server is not running. Start the backend server to use this feature.'); return; }
  if (error)      { showAuthError(error); return; }

  // Hide form, show success
  document.querySelector('#auth-overlay .auth-form').style.display = 'none';
  const successEl = document.getElementById('reset-success');
  successEl.style.display   = 'block';
  successEl.style.background = 'rgba(34,211,160,.1)';
  successEl.style.border     = '1px solid rgba(34,211,160,.3)';
  successEl.style.color      = 'var(--green)';
  successEl.style.padding    = '0.75rem';
  successEl.style.borderRadius = 'var(--radius-sm)';
  successEl.style.fontSize   = '.85rem';
  successEl.innerHTML = `
    ✓ ${data.message}<br>
    <button class="auth-link" style="margin-top:.5rem" onclick="showPage('login')">
      Go to Login →
    </button>
  `;

  // Clear the token from the URL
  window.history.replaceState({}, '', '#home');
}


/* ─────────────────────────────────────────
   PROFILE PAGE
───────────────────────────────────────── */

function renderProfilePage() {
  if (!isLoggedIn()) { showPage('login'); return ''; }
  const u = currentUser;

  return `
    <div class="profile-page">
      <button class="auth-close" onclick="closeAuthOverlay()">✕</button>

      <div class="profile-header">
        <div class="profile-avatar-large">${u.firstName.charAt(0)}${u.lastName.charAt(0)}</div>
        <div>
          <h2 class="profile-name">${u.firstName} ${u.lastName}</h2>
          <p class="profile-email">${u.email}</p>
          <p class="profile-since">Member since ${new Date(u.createdAt || Date.now()).toLocaleDateString('en-PH', { year:'numeric', month:'long' })}</p>
        </div>
      </div>

      <div class="profile-tabs">
        <button class="profile-tab active" onclick="switchProfileTab('info', this)">Personal Info</button>
        <button class="profile-tab"        onclick="switchProfileTab('security', this)">Security</button>
        <button class="profile-tab"        onclick="switchProfileTab('orders', this)">My Orders</button>
      </div>

      <!-- Personal Info -->
      <div id="profile-tab-info" class="profile-tab-content">
        <div class="auth-form" style="max-width:520px">
          <div class="auth-row-2">
            <div class="auth-field">
              <label class="auth-label">First Name</label>
              <input class="auth-input" id="pf-first" value="${u.firstName}">
            </div>
            <div class="auth-field">
              <label class="auth-label">Last Name</label>
              <input class="auth-input" id="pf-last" value="${u.lastName}">
            </div>
          </div>
          <div class="auth-field">
            <label class="auth-label">Email</label>
            <input class="auth-input" id="pf-email" type="email" value="${u.email}">
          </div>
          <div class="auth-field">
            <label class="auth-label">Phone</label>
            <input class="auth-input" id="pf-phone" value="${u.phone || ''}">
          </div>
          <div class="auth-field">
            <label class="auth-label">Delivery Address</label>
            <input class="auth-input" id="pf-address" placeholder="Street address" value="${u.address || ''}">
          </div>
          <div class="auth-row-2">
            <div class="auth-field">
              <label class="auth-label">City</label>
              <input class="auth-input" id="pf-city" placeholder="Manila" value="${u.city || ''}">
            </div>
            <div class="auth-field">
              <label class="auth-label">Country</label>
              <select class="auth-input" id="pf-country">
                <option ${(u.country||'Philippines')==='Philippines'?'selected':''}>Philippines</option>
                <option ${u.country==='United States'?'selected':''}>United States</option>
                <option ${u.country==='Japan'?'selected':''}>Japan</option>
                <option ${u.country==='Singapore'?'selected':''}>Singapore</option>
              </select>
            </div>
          </div>
          <div id="profile-msg" style="display:none;padding:.6rem .85rem;border-radius:var(--radius-sm);font-size:.82rem"></div>
          <button class="auth-btn-primary" id="pf-save-btn" onclick="saveProfileInfo()">Save Changes</button>
        </div>
      </div>

      <!-- Security -->
      <div id="profile-tab-security" class="profile-tab-content" style="display:none">
        <div class="auth-form" style="max-width:420px">
          <h3 style="font-size:1rem;font-weight:700;margin-bottom:1rem">Change Password</h3>
          <div class="auth-field">
            <label class="auth-label">Current Password</label>
            <input class="auth-input" id="sec-current" type="password" placeholder="••••••••">
          </div>
          <div class="auth-field">
            <label class="auth-label">New Password</label>
            <input class="auth-input" id="sec-new" type="password" placeholder="Min. 8 characters">
          </div>
          <div class="auth-field">
            <label class="auth-label">Confirm New Password</label>
            <input class="auth-input" id="sec-confirm" type="password" placeholder="Repeat new password">
          </div>
          <div id="sec-msg" style="display:none;padding:.6rem .85rem;border-radius:var(--radius-sm);font-size:.82rem"></div>
          <button class="auth-btn-primary" id="sec-btn" onclick="changePassword()">Update Password</button>

          <div style="margin-top:2rem;padding-top:1.5rem;border-top:1px solid var(--border)">
            <h3 style="font-size:1rem;font-weight:700;margin-bottom:.5rem;color:var(--red)">Danger Zone</h3>
            <p style="font-size:.82rem;color:var(--text-2);margin-bottom:.85rem">
              Logging out will clear your session. Your data is saved.
            </p>
            <button class="auth-btn-danger" onclick="logOut()">Log Out</button>
          </div>
        </div>
      </div>

      <!-- My Orders -->
      <div id="profile-tab-orders" class="profile-tab-content" style="display:none">
        <div style="max-width:680px">
          ${(() => {
            const myOrders = ORDERS.filter(o => o.userId === u.id);
            if (myOrders.length === 0) {
              return `
                <div style="text-align:center;padding:3rem;color:var(--text-2)">
                  <div style="font-size:3rem;opacity:.2;margin-bottom:1rem">📦</div>
                  <p style="font-size:.9rem">You have no orders yet.</p>
                  <button class="auth-btn-primary"
                          style="margin-top:1.25rem;width:auto;padding:.62rem 1.5rem"
                          onclick="closeAuthOverlay();showPage('shop')">Start Shopping</button>
                </div>
              `;
            }
            return myOrders.slice(0, 5).map(o => renderOrderCard(o)).join('') +
              `<button class="auth-btn-secondary" onclick="closeAuthOverlay();showPage('orders')">View All Orders</button>`;
          })()}
        </div>
      </div>
    </div>
  `;
}

function switchProfileTab(tab, btn) {
  document.querySelectorAll('.profile-tab-content').forEach(el => el.style.display = 'none');
  document.querySelectorAll('.profile-tab').forEach(el => el.classList.remove('active'));
  document.getElementById('profile-tab-' + tab).style.display = 'block';
  btn.classList.add('active');
}

async function saveProfileInfo() {
  const updated = {
    firstName: document.getElementById('pf-first').value.trim(),
    lastName:  document.getElementById('pf-last').value.trim(),
    email:     document.getElementById('pf-email').value.trim().toLowerCase(),
    phone:     document.getElementById('pf-phone').value.trim(),
    address:   document.getElementById('pf-address').value.trim(),
    city:      document.getElementById('pf-city').value.trim(),
    country:   document.getElementById('pf-country').value,
  };

  setAuthBtnLoading('pf-save-btn', true);

  const { data, error, serverDown } = await apiCall('PUT', '/auth/profile', updated);

  setAuthBtnLoading('pf-save-btn', false);

  if (!serverDown && error) {
    showInlineMsg('profile-msg', error, false); return;
  }

  // Update local state
  const merged = { ...currentUser, ...updated };
  if (data?.user) Object.assign(merged, normalizeUser(data.user));

  // Update in local users array too
  const idx = users.findIndex(u => u.id === currentUser.id);
  if (idx !== -1) users[idx] = merged;
  saveUsers();
  saveCurrentUser(merged);
  updateNavUser();
  showInlineMsg('profile-msg', '✓ Profile updated successfully!', true);
}

async function changePassword() {
  const current = document.getElementById('sec-current')?.value;
  const newPw   = document.getElementById('sec-new')?.value;
  const confirm = document.getElementById('sec-confirm')?.value;

  if (!current || !newPw || !confirm) { showInlineMsg('sec-msg', 'Please fill in all fields.', false); return; }
  if (newPw.length < 8)               { showInlineMsg('sec-msg', 'New password must be at least 8 characters.', false); return; }
  if (newPw !== confirm)              { showInlineMsg('sec-msg', 'Passwords do not match.', false); return; }

  setAuthBtnLoading('sec-btn', true);

  const { error, serverDown } = await apiCall('PUT', '/auth/change-password', {
    currentPassword: current,
    newPassword:     newPw,
  });

  setAuthBtnLoading('sec-btn', false);

  if (serverDown) {
    // Fallback: localStorage
    if (hashPassword(current) !== currentUser.passwordHash) {
      showInlineMsg('sec-msg', 'Current password is incorrect.', false); return;
    }
    const updated = { ...currentUser, passwordHash: hashPassword(newPw) };
    const idx = users.findIndex(u => u.id === currentUser.id);
    if (idx !== -1) users[idx] = updated;
    saveUsers();
    saveCurrentUser(updated);
  } else if (error) {
    showInlineMsg('sec-msg', error, false); return;
  }

  document.getElementById('sec-current').value = '';
  document.getElementById('sec-new').value     = '';
  document.getElementById('sec-confirm').value = '';
  showInlineMsg('sec-msg', '✓ Password updated successfully!', true);
}

function logOut() {
  clearAuthToken();
  clearCurrentUser();
  updateNavUser();
  document.getElementById('auth-overlay')?.remove();
  showPage('home');
  showToast('You have been logged out. See you soon!', '');
}


/* ─────────────────────────────────────────
   WISHLIST PAGE
───────────────────────────────────────── */

function renderWishlistPage() {
  if (!isLoggedIn()) { showPage('login'); return ''; }
  const items = [...wishlist].map(id => getProduct(id)).filter(Boolean);

  return `
    <div class="profile-page">
      <button class="auth-close" onclick="closeAuthOverlay()">✕</button>
      <h2 class="auth-title" style="margin-bottom:.4rem">My Wishlist</h2>
      <p class="auth-subtitle" style="margin-bottom:1.75rem">
        ${items.length} saved item${items.length !== 1 ? 's' : ''}
      </p>
      ${items.length === 0
        ? `<div style="text-align:center;padding:3rem;color:var(--text-2)">
             <div style="font-size:3rem;opacity:.2;margin-bottom:1rem">♡</div>
             <p>Your wishlist is empty.<br>Tap ♡ on any product to save it.</p>
             <button class="auth-btn-primary" style="margin-top:1.5rem"
                     onclick="closeAuthOverlay();showPage('shop')">Browse Products</button>
           </div>`
        : `<div class="product-grid" style="max-width:900px">
             ${items.map(p => renderProductCard(p)).join('')}
           </div>`
      }
    </div>
  `;
}

function toggleWishlist(productId) {
  if (!isLoggedIn()) {
    showToast('Please log in to save items to your wishlist.', '');
    showPage('login');
    return;
  }
  if (wishlist.has(productId)) {
    wishlist.delete(productId);
    showToast('Removed from wishlist', '');
  } else {
    wishlist.add(productId);
    showToast('Saved to wishlist ♥', 'success');
  }
  saveWishlist();
}


/* ─────────────────────────────────────────
   SHARED UTILITIES
───────────────────────────────────────── */

/** The Cartify logo SVG used in auth cards */
function cartifyLogo() {
  return `
    <div class="auth-logo" onclick="closeAuthOverlay()">
      <svg width="28" height="28" viewBox="0 0 30 30" fill="none">
        <rect width="30" height="30" rx="8" fill="#4f6ef7"/>
        <path d="M6.5 7h2.5l2.8 10h8.2l2-6.5H11"
              stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        <circle cx="13.5" cy="20.5" r="1.5" fill="white"/>
        <circle cx="19"   cy="20.5" r="1.5" fill="white"/>
        <path d="M21.5 8l.5 1.2 1.2.5-1.2.5-.5 1.2-.5-1.2-1.2-.5 1.2-.5z" fill="rgba(255,255,255,.95)"/>
      </svg>
      <span class="auth-logo-text">Cart<span>ify</span></span>
    </div>
  `;
}

function showAuthError(msg) {
  const el = document.getElementById('auth-error');
  if (!el) return;
  el.textContent    = msg;
  el.style.display  = 'block';
}

function showInlineMsg(id, msg, success) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent    = msg;
  el.style.display  = 'block';
  el.style.background   = success ? 'rgba(34,211,160,.1)'  : 'rgba(240,92,92,.1)';
  el.style.border       = success ? '1px solid rgba(34,211,160,.3)' : '1px solid rgba(240,92,92,.3)';
  el.style.color        = success ? 'var(--green)' : 'var(--red)';
  if (success) setTimeout(() => { el.style.display = 'none'; }, 3500);
}

function togglePasswordVisibility(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  input.type    = input.type === 'password' ? 'text' : 'password';
  btn.textContent = input.type === 'password' ? '👁' : '🙈';
}

function setAuthBtnLoading(btnId, loading) {
  const btn = document.getElementById(btnId);
  if (!btn) return;
  btn.disabled    = loading;
  btn.style.opacity = loading ? '0.65' : '1';
  if (loading) btn.dataset.origText = btn.textContent;
  btn.textContent   = loading ? 'Please wait…' : (btn.dataset.origText || btn.textContent);
}

/**
 * Normalise a server-side user (snake_case) to the
 * camelCase shape the rest of the frontend expects.
 */
function normalizeUser(u) {
  return {
    id:           u.id,
    firstName:    u.first_name  || u.firstName  || '',
    lastName:     u.last_name   || u.lastName   || '',
    email:        u.email       || '',
    phone:        u.phone       || '',
    address:      u.address     || '',
    city:         u.city        || '',
    country:      u.country     || 'Philippines',
    createdAt:    u.created_at  || u.createdAt  || new Date().toISOString(),
    // passwordHash only present in localStorage fallback path
    passwordHash: u.passwordHash || undefined,
  };
}

/* ─────────────────────────────────────────
   AUTO-HANDLE RESET LINK
   If the page loads with #reset-password?token=...
   open the reset password form automatically.
───────────────────────────────────────── */
(function checkResetLink() {
  if (window.location.hash.startsWith('#reset-password')) {
    setTimeout(() => showPage('reset-password'), 100);
  }
})();

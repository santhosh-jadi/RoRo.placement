// ==========================================================================
// RoRo Placement Platform - Header Auth Navigation & Email Verification Bar
// ==========================================================================

(function () {
  function injectAuthUi() {
    const navActions = document.querySelector('.nav-actions');
    if (!navActions) return;

    const slot = document.createElement('div');
    slot.id = 'roroAuthNavSlot';
    slot.className = 'auth-nav-slot';
    navActions.appendChild(slot);

    renderNavAuth();
    window.addEventListener('roro:auth-changed', renderNavAuth);
    handleVerificationQueryParam();
  }

  function renderNavAuth() {
    const slot = document.getElementById('roroAuthNavSlot');
    if (!slot) return;

    const existingBanner = document.getElementById('roroVerifyBanner');
    if (existingBanner) existingBanner.remove();

    const user = window.roroApi ? window.roroApi.getUser() : null;
    if (!user) {
      const currentRedirect = encodeURIComponent(window.location.pathname.split('/').pop() || 'index.html');
      slot.innerHTML = `
        <a href="login.html?redirect=${currentRedirect}" class="btn btn-outline nav-btn" style="text-decoration:none;">Sign In</a>
        <a href="signup.html" class="btn btn-primary nav-btn" style="text-decoration:none; background:linear-gradient(135deg,#8b5cf6,#3b82f6); border:none;">Sign Up</a>
      `;
      return;
    }

    if (!user.emailVerified) {
      const banner = document.createElement('div');
      banner.id = 'roroVerifyBanner';
      banner.className = 'verify-banner';
      banner.innerHTML = `
        <span>Your email <strong>${escapeHtml(user.email)}</strong> is not verified yet.</span>
        <button id="resendVerifyBtn" class="btn btn-outline" style="padding:0.2rem 0.65rem; font-size:0.76rem; border-color:#fbbf24; color:#fde68a;">Resend Verification Link</button>
      `;
      document.body.prepend(banner);
      document.getElementById('resendVerifyBtn')?.addEventListener('click', async () => {
        try {
          const res = await window.roroApi.resendVerification(user.email);
          if (res.devToken) {
            const verifyRes = await window.roroApi.verifyEmail(res.devToken);
            await window.roroApi.getMe();
            showToast(verifyRes.message || 'Email verified!');
          } else {
            showToast(res.message || 'Verification email sent');
          }
        } catch (e) {
          showToast(e.message);
        }
      });
    }

    const initials = (user.fullName || user.username || 'U').split(' ').map(s => s[0]).join('').slice(0, 2).toUpperCase();
    const avatarHtml = user.avatarUrl
      ? `<img src="${escapeHtml(user.avatarUrl)}" alt="Avatar" />`
      : initials;

    slot.innerHTML = `
      <span class="streak-pill" title="Daily Learning Streak">🔥 ${user.currentStreak || 0}d</span>
      <div class="user-menu-wrap">
        <button id="userMenuBtn" class="user-avatar-btn" type="button">
          <span class="user-avatar-circle">${avatarHtml}</span>
          <span>${escapeHtml(user.fullName || user.username)}</span>
          <span class="role-chip ${user.role}">${user.role}</span>
        </button>
        <div id="userDropdown" class="user-dropdown">
          <div class="user-dropdown-header">
            <div style="font-weight:700; font-size:0.88rem;">${escapeHtml(user.fullName)}</div>
            <div style="font-size:0.75rem; color:var(--text-muted);">${escapeHtml(user.email)}</div>
          </div>
          <a href="dashboard.html" class="user-dropdown-item">📊 My Dashboard & Settings</a>
          ${(user.role === 'MENTOR' || user.role === 'ADMIN') ? '<a href="mentor.html" class="user-dropdown-item">🧭 Mentor Portal</a>' : ''}
          ${user.role === 'ADMIN' ? '<a href="admin.html" class="user-dropdown-item">🛡️ Admin Console</a>' : ''}
          <a href="index.html" class="user-dropdown-item">💻 140 Practice Arena</a>
          <button id="logoutBtn" class="user-dropdown-item danger" type="button">🚪 Sign Out</button>
        </div>
      </div>
    `;

    const menuBtn = document.getElementById('userMenuBtn');
    const dropdown = document.getElementById('userDropdown');
    menuBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown?.classList.toggle('open');
    });
    document.addEventListener('click', () => dropdown?.classList.remove('open'));
    document.getElementById('logoutBtn')?.addEventListener('click', async () => {
      await window.roroApi.logout();
      showToast('Signed out securely');
      window.location.href = 'login.html';
    });
  }

  function openAuthModal(tab = 'login') {
    const target = tab === 'register' ? 'signup.html' : (tab === 'forgot' ? 'forgot-password.html' : 'login.html');
    window.location.href = target;
  }

  async function handleVerificationQueryParam() {
    const params = new URLSearchParams(window.location.search);
    const verifyToken = params.get('verifyToken');
    if (verifyToken && window.roroApi) {
      try {
        const res = await window.roroApi.verifyEmail(verifyToken);
        if (window.roroApi.isAuthenticated()) await window.roroApi.getMe();
        showToast(res.message);
      } catch (e) {
        showToast(e.message);
      }
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }

  function showToast(msg) {
    if (window.app && typeof window.app.showToast === 'function') {
      window.app.showToast(msg);
      return;
    }
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    container.appendChild(t);
    setTimeout(() => t.remove(), 2800);
  }

  function escapeHtml(s) {
    if (!s) return '';
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  window.roroAuthUi = { openAuthModal, renderNavAuth };
  document.addEventListener('DOMContentLoaded', injectAuthUi);
})();

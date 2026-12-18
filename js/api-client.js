// ==========================================================================
// RoRo Placement Platform - Cookie + CSRF Session API Client
// Uses HttpOnly SameSite cookies (no long-lived tokens stored in localStorage)
// ==========================================================================

(function () {
  const UI_SESSION_KEY = 'roro_ui_user_v2';

  function isLocalHostname(hostname) {
    return hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '[::1]' || hostname === '0.0.0.0';
  }

  function resolveApiBase() {
    const metaBase = document.querySelector('meta[name="roro-api-base"]')?.getAttribute('content') || '';
    const envBase = (window.__RORO_ENV__ && window.__RORO_ENV__.API_BASE_URL) || '';
    const configured = (window.RORO_API_BASE || envBase || metaBase).trim().replace(/\/+$/, '');
    if (configured) return configured;

    const { protocol, hostname, port } = window.location;
    if (protocol === 'file:') return 'http://localhost:8080';
    if (isLocalHostname(hostname) && port !== '8080') {
      const targetHost = (hostname === '[::1]' || hostname === '0.0.0.0') ? 'localhost' : hostname;
      return `${protocol}//${targetHost}:8080`;
    }
    return '';
  }

  class ApiClient {
    constructor() {
      this.baseUrl = resolveApiBase();
      this.session = this.loadSession();
      this.hydrateSessionFromCookie();
    }

    loadSession() {
      try {
        // Purge any legacy localStorage token entries if present
        localStorage.removeItem('roro_platform_auth_v1');
        const raw = sessionStorage.getItem(UI_SESSION_KEY);
        return raw ? JSON.parse(raw) : null;
      } catch (e) {
        return null;
      }
    }

    saveSession(user) {
      this.session = user ? { user } : null;
      if (user) {
        sessionStorage.setItem(UI_SESSION_KEY, JSON.stringify({ user }));
      } else {
        sessionStorage.removeItem(UI_SESSION_KEY);
      }
      window.dispatchEvent(new CustomEvent('roro:auth-changed', { detail: this.session }));
    }

    isAuthenticated() {
      return !!(this.session && this.session.user);
    }

    getUser() {
      return this.session ? this.session.user : null;
    }

    getCookie(name) {
      const m = document.cookie.match(new RegExp('(?:^|; )' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '=([^;]*)'));
      return m ? decodeURIComponent(m[1]) : null;
    }

    async ensureCsrfToken() {
      let token = this.getCookie('XSRF-TOKEN');
      if (!token) {
        try {
          const res = await fetch(`${this.baseUrl}/api/auth/csrf`, { credentials: 'include' });
          if (res.ok) {
            const data = await res.json();
            token = data.token || this.getCookie('XSRF-TOKEN');
          }
        } catch (e) {}
      }
      return token;
    }

    async hydrateSessionFromCookie() {
      try {
        const res = await fetch(`${this.baseUrl}/api/users/me`, { credentials: 'include' });
        if (res.ok) {
          const user = await res.json();
          this.saveSession(user);
        } else if (res.status === 401) {
          const refreshed = await this.refreshAccessToken();
          if (refreshed) {
            const retry = await fetch(`${this.baseUrl}/api/users/me`, { credentials: 'include' });
            if (retry.ok) {
              this.saveSession(await retry.json());
              return;
            }
          }
          if (this.session) this.saveSession(null);
        }
      } catch (e) {
        // Offline / static server mode
      }
    }

    async request(path, options = {}, retryOn401 = true) {
      const method = (options.method || 'GET').toUpperCase();
      const headers = Object.assign({}, options.headers || {});
      if (!(options.body instanceof FormData) && !headers['Content-Type']) {
        headers['Content-Type'] = 'application/json';
      }

      if (!['GET', 'HEAD', 'OPTIONS', 'TRACE'].includes(method)) {
        const csrf = await this.ensureCsrfToken();
        if (csrf) headers['X-XSRF-TOKEN'] = csrf;
      }

      let res;
      try {
        res = await fetch(`${this.baseUrl}${path}`, {
          ...options,
          method,
          credentials: 'include',
          headers
        });
      } catch (netErr) {
        const target = this.baseUrl || window.location.origin;
        throw new Error(`Unable to reach backend API (${target}). Please verify the backend service is deployed and running.`);
      }

      if (res.status === 404 && !this.baseUrl && path.startsWith('/api/') && isLocalHostname(window.location.hostname)) {
        this.baseUrl = 'http://localhost:8080';
        try {
          res = await fetch(`${this.baseUrl}${path}`, {
            ...options,
            method,
            credentials: 'include',
            headers
          });
        } catch (netErr) {
          throw new Error('Cannot reach local backend server at http://localhost:8080.');
        }
      }

      if (res.status === 401 && retryOn401 && !path.startsWith('/api/auth/')) {
        const refreshed = await this.refreshAccessToken();
        if (refreshed) {
          return this.request(path, options, false);
        }
        this.saveSession(null);
      }

      if (res.status === 204) return null;

      const text = await res.text();
      let data = null;
      try { data = text ? JSON.parse(text) : null; } catch (e) { data = { message: text }; }

      if (!res.ok) {
        const fallbackMsg = res.status === 404
          ? (isLocalHostname(window.location.hostname)
            ? 'API endpoint not found (404). Make sure the backend server is running at http://localhost:8080.'
            : 'API endpoint not found (404). Configure RORO_API_BASE with your deployed backend URL or deploy the full-stack backend.')
          : `Request failed (${res.status})`;
        const rawMsg = data && (data.message || data.error);
        const msg = (rawMsg && !rawMsg.startsWith('<')) ? rawMsg : fallbackMsg;
        const err = new Error(msg);
        err.status = res.status;
        err.data = data;
        throw err;
      }
      return data;
    }

    async refreshAccessToken() {
      try {
        const res = await fetch(`${this.baseUrl}/api/auth/refresh`, {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({})
        });
        if (!res.ok) return false;
        const data = await res.json();
        this.saveSession(data.user);
        return true;
      } catch (e) {
        return false;
      }
    }

    // Auth
    async login(identifier, password, rememberMe = true) {
      const data = await this.request('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ identifier, password, rememberMe })
      }, false);
      this.saveSession(data.user);
      return data;
    }

    async register(payload) {
      const data = await this.request('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify(payload)
      }, false);
      this.saveSession(data.user);
      return data;
    }

    async logout() {
      try {
        await this.request('/api/auth/logout', { method: 'POST', body: JSON.stringify({}) }, false);
      } catch (e) {}
      this.saveSession(null);
    }

    async forgotPassword(email) {
      return this.request('/api/auth/forgot-password', {
        method: 'POST',
        body: JSON.stringify({ email })
      }, false);
    }

    async resetPassword(token, newPassword) {
      return this.request('/api/auth/reset-password', {
        method: 'POST',
        body: JSON.stringify({ token, newPassword })
      }, false);
    }

    async verifyEmail(token) {
      return this.request(`/api/auth/verify-email?token=${encodeURIComponent(token)}`, { method: 'GET' }, false);
    }

    async resendVerification(email) {
      return this.request('/api/auth/resend-verification', {
        method: 'POST',
        body: JSON.stringify({ email })
      }, false);
    }

    async getOAuthProviders() {
      return this.request('/api/auth/oauth/providers', { method: 'GET' }, false);
    }

    // User Profile
    async getMe() {
      const user = await this.request('/api/users/me');
      this.saveSession(user);
      return user;
    }

    async updateProfile(payload) {
      const user = await this.request('/api/users/me', {
        method: 'PUT',
        body: JSON.stringify(payload)
      });
      this.saveSession(user);
      return user;
    }

    async uploadAvatar(file) {
      const formData = new FormData();
      formData.append('file', file);
      const user = await this.request('/api/users/me/avatar', {
        method: 'POST',
        body: formData
      });
      this.saveSession(user);
      return user;
    }

    async changePassword(currentPassword, newPassword) {
      return this.request('/api/users/me/password', {
        method: 'POST',
        body: JSON.stringify({ currentPassword, newPassword })
      });
    }

    async deleteAccount(password) {
      const res = await this.request('/api/users/me', {
        method: 'DELETE',
        body: JSON.stringify({ password })
      }, false);
      this.saveSession(null);
      return res;
    }

    async getMyFeedback() {
      return this.request('/api/users/me/feedback');
    }

    async markFeedbackRead(id) {
      return this.request(`/api/users/me/feedback/${id}/read`, { method: 'POST' });
    }

    // Problems & Progress
    async getProblemDetail(id) {
      return this.request(`/api/problems/${encodeURIComponent(id)}`);
    }

    async getProgress() {
      return this.request('/api/progress');
    }

    async syncProgress(payload) {
      return this.request('/api/progress/sync', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
    }

    async toggleSolved(problemId, solved) {
      return this.request(`/api/progress/${encodeURIComponent(problemId)}/solve`, {
        method: 'POST',
        body: JSON.stringify({ solved })
      });
    }

    async toggleStarred(problemId, starred) {
      return this.request(`/api/progress/${encodeURIComponent(problemId)}/star`, {
        method: 'POST',
        body: JSON.stringify({ starred })
      });
    }

    async saveNotes(problemId, notes) {
      return this.request(`/api/progress/${encodeURIComponent(problemId)}/notes`, {
        method: 'PUT',
        body: JSON.stringify({ notes })
      });
    }

    async saveDraft(problemId, language, code) {
      return this.request(`/api/progress/${encodeURIComponent(problemId)}/draft`, {
        method: 'PUT',
        body: JSON.stringify({ language, code })
      });
    }

    async getDashboard() {
      return this.request('/api/progress/dashboard');
    }

    // Code Execution
    async runCode(problemId, language, code) {
      return this.request('/api/submissions/run', {
        method: 'POST',
        body: JSON.stringify({ problemId, language, code })
      });
    }

    async submitCode(problemId, language, code) {
      return this.request('/api/submissions/submit', {
        method: 'POST',
        body: JSON.stringify({ problemId, language, code })
      });
    }

    async getProblemSubmissions(problemId) {
      return this.request(`/api/submissions/problem/${encodeURIComponent(problemId)}`);
    }

    async getMySubmissions() {
      return this.request('/api/submissions/me');
    }

    // Mentor
    async getMentorStudents() {
      return this.request('/api/mentor/students');
    }

    async getMentorStudentDashboard(studentId) {
      return this.request(`/api/mentor/students/${studentId}`);
    }

    async getMentorStudentSubmissions(studentId) {
      return this.request(`/api/mentor/students/${studentId}/submissions`);
    }

    async postMentorFeedback(payload) {
      return this.request('/api/mentor/feedback', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
    }

    // Admin
    async getAdminStats() {
      return this.request('/api/admin/stats');
    }

    async getAdminUsers() {
      return this.request('/api/admin/users');
    }

    async updateUserRole(userId, role) {
      return this.request(`/api/admin/users/${userId}/role`, {
        method: 'PATCH',
        body: JSON.stringify({ role })
      });
    }

    async updateUserStatus(userId, enabled) {
      return this.request(`/api/admin/users/${userId}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ enabled })
      });
    }

    async getAdminTestCases(problemId) {
      return this.request(`/api/admin/problems/${encodeURIComponent(problemId)}/test-cases`);
    }

    async createAdminProblem(payload) {
      return this.request('/api/admin/problems', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
    }

    async updateAdminProblem(problemId, payload) {
      return this.request(`/api/admin/problems/${encodeURIComponent(problemId)}`, {
        method: 'PUT',
        body: JSON.stringify(payload)
      });
    }

    async deleteAdminProblem(problemId) {
      return this.request(`/api/admin/problems/${encodeURIComponent(problemId)}`, {
        method: 'DELETE'
      });
    }
  }

  window.roroApi = new ApiClient();
})();

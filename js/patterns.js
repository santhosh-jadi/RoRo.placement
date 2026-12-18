// ==========================================================================
// Master DSA Interview Patterns - Controller (patterns.js)
// Table of Contents Scrollspy, Live Filter, Code Tabs & Language Sync
// ==========================================================================

const STORAGE_KEY = 'dsa_placement_prep_state_v1';
let currentPreferredLang = 'java';

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initSidebarSearch();
  initCategoryFilter();
  initScrollspy();
  initCodeTabs();
  initCodeCopy();
  initBackToTop();
});

// --------------------------------------------------------------------------
// Theme Synchronization
// --------------------------------------------------------------------------
function initTheme() {
  let theme = 'dark';
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.theme) theme = parsed.theme;
      if (parsed.currentLanguage) currentPreferredLang = parsed.currentLanguage;
    }
  } catch (e) {
    console.warn('Could not read saved theme:', e);
  }

  applyTheme(theme);

  const themeBtn = document.getElementById('themeToggleBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);

      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        const obj = saved ? JSON.parse(saved) : {};
        obj.theme = next;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
      } catch (e) {
        console.warn('Could not save theme:', e);
      }
    });
  }
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const themeBtn = document.getElementById('themeToggleBtn');
  if (themeBtn) {
    themeBtn.innerHTML = theme === 'dark'
      ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>'
      : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
    themeBtn.title = theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
  }
}

// --------------------------------------------------------------------------
// Sidebar Live Filter
// --------------------------------------------------------------------------
function initSidebarSearch() {
  const searchInput = document.getElementById('sidebarSearchInput');
  if (!searchInput) return;

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    const links = document.querySelectorAll('.sidebar-link');
    const sections = document.querySelectorAll('.pattern-section');

    links.forEach(link => {
      const text = link.textContent.toLowerCase();
      const match = text.includes(query);
      link.style.display = match ? 'flex' : 'none';
    });

    if (query.length > 1) {
      sections.forEach(sec => {
        const secText = sec.textContent.toLowerCase();
        sec.style.display = secText.includes(query) ? 'block' : 'none';
      });
    } else {
      sections.forEach(sec => sec.style.display = 'block');
    }
  });
}

// --------------------------------------------------------------------------
// Category Pills Filter
// --------------------------------------------------------------------------
function initCategoryFilter() {
  const pills = document.querySelectorAll('.quick-nav-pill');
  if (!pills.length) return;

  pills.forEach(pill => {
    pill.addEventListener('click', (e) => {
      e.preventDefault();
      pills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      const filter = pill.dataset.filter;
      const sections = document.querySelectorAll('.pattern-section');

      sections.forEach(sec => {
        if (filter === 'all') {
          sec.style.display = 'block';
        } else if (filter === 'video') {
          sec.style.display = sec.classList.contains('video-pattern') ? 'block' : 'none';
        } else {
          sec.style.display = sec.dataset.category === filter ? 'block' : 'none';
        }
      });
    });
  });
}

// --------------------------------------------------------------------------
// Scrollspy with IntersectionObserver
// --------------------------------------------------------------------------
function initScrollspy() {
  const links = document.querySelectorAll('.sidebar-link');
  const sections = document.querySelectorAll('.pattern-section');
  if (!links.length || !sections.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        links.forEach(link => {
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
            link.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, {
    rootMargin: '-80px 0px -65% 0px',
    threshold: 0
  });

  sections.forEach(sec => observer.observe(sec));
}

// --------------------------------------------------------------------------
// Code Tabs & Language Preference Sync
// --------------------------------------------------------------------------
function initCodeTabs() {
  const templateBoxes = document.querySelectorAll('.code-template-box');

  templateBoxes.forEach(box => {
    const tabBtns = box.querySelectorAll('.lang-tab-btn');
    const tabPanes = box.querySelectorAll('.code-tab-pane');

    // Set initial active based on currentPreferredLang
    tabBtns.forEach(btn => {
      if (btn.dataset.lang === currentPreferredLang) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    tabPanes.forEach(pane => {
      if (pane.dataset.lang === currentPreferredLang) {
        pane.classList.add('active');
      } else {
        pane.classList.remove('active');
      }
    });

    // Event listener for tab clicking
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const lang = btn.dataset.lang;
        currentPreferredLang = lang;

        // Synchronize all code boxes on page to this language
        document.querySelectorAll('.code-template-box').forEach(b => {
          b.querySelectorAll('.lang-tab-btn').forEach(tb => {
            tb.classList.toggle('active', tb.dataset.lang === lang);
          });
          b.querySelectorAll('.code-tab-pane').forEach(tp => {
            tp.classList.toggle('active', tp.dataset.lang === lang);
          });
        });
      });
    });
  });
}

// --------------------------------------------------------------------------
// Code Copy to Clipboard
// --------------------------------------------------------------------------
function initCodeCopy() {
  document.querySelectorAll('.copy-template-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const box = btn.closest('.code-template-box');
      const activePane = box.querySelector('.code-tab-pane.active');
      if (!activePane) return;

      const code = activePane.innerText;
      navigator.clipboard.writeText(code).then(() => {
        const orig = btn.innerHTML;
        btn.innerHTML = '<span style="color:#34d399;">✓ Copied!</span>';
        showToast('Code template copied to clipboard! 📋');
        setTimeout(() => {
          btn.innerHTML = orig;
        }, 2000);
      }).catch(err => {
        console.error('Copy failed:', err);
      });
    });
  });
}

// --------------------------------------------------------------------------
// Toast Notification
// --------------------------------------------------------------------------
function showToast(msg) {
  let toast = document.getElementById('patternsToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'patternsToast';
    toast.style.cssText = 'position:fixed;bottom:2rem;left:50%;transform:translateX(-50%);background:#1e293b;color:#f8fafc;padding:0.75rem 1.5rem;border-radius:9999px;border:1px solid #38bdf8;box-shadow:0 10px 25px rgba(0,0,0,0.5);font-size:0.88rem;font-weight:600;z-index:9999;transition:all 0.3s ease;opacity:0;pointer-events:none;';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = '1';
  toast.style.transform = 'translateX(-50%) translateY(0)';

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(10px)';
  }, 2500);
}

// --------------------------------------------------------------------------
// Floating Back to Top Button
// --------------------------------------------------------------------------
function initBackToTop() {
  const btn = document.getElementById('backToTopBtn');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ==========================================================================
// Master DSA Study Guide & Exam Preparation - Controller (prepare.js)
// Table of Contents Scrollspy, Live Filter, Code Copying, Accordions & Theme Sync
// ==========================================================================

const STORAGE_KEY = 'dsa_placement_prep_state_v1';

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initSidebarSearch();
  initScrollspy();
  initCodeCopy();
  initAccordions();
  initBackToTop();
  initMobileDrawer();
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

      // Persist in localStorage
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
      ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
           <circle cx="12" cy="12" r="5"></circle>
           <line x1="12" y1="1" x2="12" y2="3"></line>
           <line x1="12" y1="21" x2="12" y2="23"></line>
           <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
           <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
           <line x1="1" y1="12" x2="3" y2="12"></line>
           <line x1="21" y1="12" x2="23" y2="12"></line>
           <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
           <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
         </svg>`
      : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
           <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
         </svg>`;
    themeBtn.title = theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
  }
}

// --------------------------------------------------------------------------
// Sidebar Table of Contents Live Filter
// --------------------------------------------------------------------------
function initSidebarSearch() {
  const searchInput = document.getElementById('sidebarSearchInput');
  const links = document.querySelectorAll('.sidebar-link');
  const groups = document.querySelectorAll('.sidebar-group');

  if (!searchInput) return;

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();

    links.forEach(link => {
      const text = link.textContent.toLowerCase();
      const match = text.includes(query);
      link.style.display = match ? 'flex' : 'none';
    });

    // Check if entire group is empty
    groups.forEach(group => {
      const visibleLinks = group.querySelectorAll('.sidebar-link[style*="display: flex"], .sidebar-link:not([style*="display: none"])');
      const title = group.querySelector('.sidebar-group-title');
      if (title) {
        title.style.display = visibleLinks.length === 0 && query ? 'none' : 'block';
      }
    });
  });
}

// --------------------------------------------------------------------------
// Scrollspy for Active Section
// --------------------------------------------------------------------------
function initScrollspy() {
  const sections = document.querySelectorAll('.dsa-part-section');
  const links = document.querySelectorAll('.sidebar-link');

  if (!sections.length || !links.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '-80px 0px -70% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        links.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
            link.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(sec => observer.observe(sec));
}

// --------------------------------------------------------------------------
// Single-Click Code Copy
// --------------------------------------------------------------------------
function initCodeCopy() {
  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('.code-copy-btn');
    if (!btn) return;

    const codeBox = btn.closest('.prepare-code-box');
    if (!codeBox) return;

    const codeContent = codeBox.querySelector('.prepare-code-content');
    if (!codeContent) return;

    try {
      await navigator.clipboard.writeText(codeContent.innerText);
      const originalHtml = btn.innerHTML;
      btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg> Copied!`;
      btn.style.borderColor = '#10b981';
      btn.style.color = '#34d399';

      setTimeout(() => {
        btn.innerHTML = originalHtml;
        btn.style.borderColor = '';
        btn.style.color = '';
      }, 2000);
    } catch (err) {
      console.error('Failed to copy code: ', err);
    }
  });
}

// --------------------------------------------------------------------------
// Accordion Toggle for Exam & Interview Q&A
// --------------------------------------------------------------------------
function initAccordions() {
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('.accordion-trigger');
    if (!trigger) return;

    const box = trigger.closest('.accordion-box');
    if (box) {
      box.classList.toggle('open');
    }
  });
}

// --------------------------------------------------------------------------
// Back to Top Button
// --------------------------------------------------------------------------
function initBackToTop() {
  const btn = document.getElementById('backToTopBtn');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// --------------------------------------------------------------------------
// Mobile Drawer Navigation
// --------------------------------------------------------------------------
function initMobileDrawer() {
  const mobileToggle = document.getElementById('mobileTocToggle');
  const sidebar = document.querySelector('.prepare-sidebar');

  if (!mobileToggle || !sidebar) return;

  mobileToggle.addEventListener('click', () => {
    sidebar.classList.toggle('mobile-open');
  });

  sidebar.addEventListener('click', (e) => {
    if (e.target.closest('.sidebar-link') && window.innerWidth <= 1024) {
      sidebar.classList.remove('mobile-open');
    }
  });
}

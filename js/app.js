// ==========================================================================
// DSA Placement Preparation App - Controller & State Engine
// ==========================================================================

const STORAGE_KEY = 'dsa_placement_prep_state_v1';

class DSAPlacementApp {
  constructor() {
    this.state = {
      solved: new Set(),
      starred: new Set(),
      notes: {},
      drafts: {},
      submissions: {},
      filterCategory: 'all',
      filterDifficulty: 'all',
      filterStatus: 'all',
      searchQuery: '',
      viewMode: 'grid',
      currentProblemId: null,
      currentLanguage: 'cpp',
      playgroundLanguage: 'javascript',
      theme: 'dark',
      activeTestCaseIndex: 0
    };

    this.saveTimeout = null;
    this.saveDraftTimeout = null;
    this.problemDetailCache = {};
    this.init();
  }

  init() {
    this.loadState();
    this.applyTheme(this.state.theme);
    this.cacheDom();
    this.visualizer = typeof AlgorithmVisualizer !== 'undefined' ? new AlgorithmVisualizer('visualizerContainer') : null;
    this.bindEvents();
    this.renderRoadmap();
    this.renderCategoryTabs();
    this.renderProblems();
    this.updateStats();
    this.initCloudSync();
  }

  // State Persistence
  loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.solved) this.state.solved = new Set(parsed.solved);
        if (parsed.starred) this.state.starred = new Set(parsed.starred);
        if (parsed.notes) this.state.notes = parsed.notes;
        if (parsed.drafts) this.state.drafts = parsed.drafts;
        if (parsed.submissions) this.state.submissions = parsed.submissions;
        if (parsed.viewMode) this.state.viewMode = parsed.viewMode;
        if (parsed.theme) this.state.theme = parsed.theme;
      }
    } catch (e) {
      console.warn('Could not parse saved state:', e);
    }
  }

  saveState() {
    try {
      const serialized = {
        solved: Array.from(this.state.solved),
        starred: Array.from(this.state.starred),
        notes: this.state.notes,
        drafts: this.state.drafts,
        submissions: this.state.submissions,
        viewMode: this.state.viewMode,
        theme: this.state.theme
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(serialized));
    } catch (e) {
      console.error('Error saving state:', e);
    }
  }

  applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    this.state.theme = theme;
    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) {
      themeBtn.innerHTML = theme === 'dark' 
        ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>'
        : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
      themeBtn.title = theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
    }
  }

  toggleTheme() {
    const newTheme = this.state.theme === 'dark' ? 'light' : 'dark';
    this.applyTheme(newTheme);
    this.saveState();
  }

  cacheDom() {
    this.dom = {
      problemsGrid: document.getElementById('problemsGrid'),
      problemsTableContainer: document.getElementById('problemsTableContainer'),
      problemsTableBody: document.getElementById('problemsTableBody'),
      searchInput: document.getElementById('searchInput'),
      searchClearBtn: document.getElementById('searchClearBtn'),
      categoryTabs: document.getElementById('categoryTabs'),
      roadmapCarousel: document.getElementById('roadmapCarousel'),
      
      // Filter buttons
      difficultyPills: document.querySelectorAll('[data-filter-diff]'),
      statusPills: document.querySelectorAll('[data-filter-status]'),
      viewPills: document.querySelectorAll('[data-view-mode]'),
      
      // Stats elements
      overallProgressPercent: document.getElementById('overallProgressPercent'),
      overallProgressCircle: document.getElementById('overallProgressCircle'),
      totalSolvedCount: document.getElementById('totalSolvedCount'),
      easySolvedCount: document.getElementById('easySolvedCount'),
      medSolvedCount: document.getElementById('medSolvedCount'),
      hardSolvedCount: document.getElementById('hardSolvedCount'),
      easyProgressBar: document.getElementById('easyProgressBar'),
      medProgressBar: document.getElementById('medProgressBar'),
      hardProgressBar: document.getElementById('hardProgressBar'),
      
      // Modals
      problemModal: document.getElementById('problemModal'),
      modalTitle: document.getElementById('modalTitle'),
      modalSectionBadge: document.getElementById('modalSectionBadge'),
      modalDifficultyBadge: document.getElementById('modalDifficultyBadge'),
      modalCompanies: document.getElementById('modalCompanies'),
      modalLeetcodeLink: document.getElementById('modalLeetcodeLink'),
      modalCloseBtn: document.getElementById('modalCloseBtn'),
      modalSolveCheckbox: document.getElementById('modalSolveCheckbox'),
      modalStarBtn: document.getElementById('modalStarBtn'),
      modalTabs: document.querySelectorAll('.modal-tab-btn'),
      tabPanes: document.querySelectorAll('.tab-pane'),
      
      // Modal Content
      modalDescription: document.getElementById('modalDescription'),
      modalExamples: document.getElementById('modalExamples'),
      modalBruteIntuition: document.getElementById('modalBruteIntuition'),
      modalBruteExplanation: document.getElementById('modalBruteExplanation'),
      modalBruteTime: document.getElementById('modalBruteTime'),
      modalBruteSpace: document.getElementById('modalBruteSpace'),
      
      modalOptIntuition: document.getElementById('modalOptIntuition'),
      modalOptExplanation: document.getElementById('modalOptExplanation'),
      modalOptTime: document.getElementById('modalOptTime'),
      modalOptSpace: document.getElementById('modalOptSpace'),
      
      modalCodeSnippet: document.getElementById('modalCodeSnippet'),
      copyCodeBtn: document.getElementById('copyCodeBtn'),
      langBtns: document.querySelectorAll('.lang-btn'),
      modalNotesTextarea: document.getElementById('modalNotesTextarea'),
      notesStatusIndicator: document.getElementById('notesStatusIndicator'),
      modalVideoIframe: document.getElementById('modalVideoIframe'),
      visualizerContainer: document.getElementById('visualizerContainer'),
      
      // Playground & Code Console
      playgroundLangSelect: document.getElementById('playgroundLangSelect'),
      sandboxStatusBadge: document.getElementById('sandboxStatusBadge'),
      codePlaygroundTextarea: document.getElementById('codePlaygroundTextarea'),
      loadSolutionTemplateBtn: document.getElementById('loadSolutionTemplateBtn'),
      resetCodeTemplateBtn: document.getElementById('resetCodeTemplateBtn'),
      copyPlaygroundBtn: document.getElementById('copyPlaygroundBtn'),
      testCaseTabs: document.getElementById('testCaseTabs'),
      testCaseDetail: document.getElementById('testCaseDetail'),
      btnRunCode: document.getElementById('btnRunCode'),
      btnSubmitCode: document.getElementById('btnSubmitCode'),
      consoleTabBtns: document.querySelectorAll('.console-tab-btn'),
      consoleSubpanes: document.querySelectorAll('.console-subpane'),
      testResultsSummary: document.getElementById('testResultsSummary'),
      stdoutContent: document.getElementById('stdoutContent'),
      submissionsList: document.getElementById('submissionsList'),
      submissionsCountBadge: document.getElementById('submissionsCountBadge'),
      modalConstraints: document.getElementById('modalConstraints'),
      
      // Cheatsheet Modal
      cheatsheetModal: document.getElementById('cheatsheetModal'),
      openCheatsheetBtn: document.getElementById('openCheatsheetBtn'),
      closeCheatsheetBtn: document.getElementById('closeCheatsheetBtn'),
      cheatsheetContent: document.getElementById('cheatsheetContent'),
      
      // Theory Modal
      theoryModal: document.getElementById('theoryModal'),
      openTheoryBtn: document.getElementById('openTheoryBtn'),
      closeTheoryBtn: document.getElementById('closeTheoryBtn'),
      theoryContent: document.getElementById('theoryContent'),
      
      // Actions
      randomProblemBtn: document.getElementById('randomProblemBtn'),
      exportBtn: document.getElementById('exportBtn'),
      resetBtn: document.getElementById('resetBtn'),
      themeToggleBtn: document.getElementById('themeToggleBtn')
    };
  }

  bindEvents() {
    // Search
    this.dom.searchInput.addEventListener('input', (e) => {
      this.state.searchQuery = e.target.value.trim().toLowerCase();
      this.dom.searchClearBtn.classList.toggle('visible', this.state.searchQuery.length > 0);
      this.renderProblems();
    });

    this.dom.searchClearBtn.addEventListener('click', () => {
      this.dom.searchInput.value = '';
      this.state.searchQuery = '';
      this.dom.searchClearBtn.classList.remove('visible');
      this.renderProblems();
    });

    // Difficulty Filters
    this.dom.difficultyPills.forEach(pill => {
      pill.addEventListener('click', () => {
        this.dom.difficultyPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        this.state.filterDifficulty = pill.dataset.filterDiff;
        this.renderProblems();
      });
    });

    // Status Filters
    this.dom.statusPills.forEach(pill => {
      pill.addEventListener('click', () => {
        this.dom.statusPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        this.state.filterStatus = pill.dataset.filterStatus;
        this.renderProblems();
      });
    });

    // View Mode Toggle (Grid vs Table)
    this.dom.viewPills.forEach(pill => {
      pill.addEventListener('click', () => {
        this.dom.viewPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        this.state.viewMode = pill.dataset.viewMode;
        this.saveState();
        this.updateViewMode();
      });
    });

    // Theme Toggle
    this.dom.themeToggleBtn.addEventListener('click', () => this.toggleTheme());

    // Modal Events
    const closeModal = () => {
      if (this.visualizer) this.visualizer.stopPlayback();
      if (this.dom.modalVideoIframe) this.dom.modalVideoIframe.src = '';
      this.dom.problemModal.close();
    };

    this.dom.modalCloseBtn.addEventListener('click', closeModal);
    const footerCloseBtn = document.getElementById('modalFooterCloseBtn');
    if (footerCloseBtn) footerCloseBtn.addEventListener('click', closeModal);
    this.dom.problemModal.addEventListener('click', (e) => {
      if (e.target === this.dom.problemModal) closeModal();
    });

    this.dom.modalSolveCheckbox.addEventListener('change', (e) => {
      if (!this.state.currentProblemId) return;
      this.toggleSolved(this.state.currentProblemId, e.target.checked);
    });

    this.dom.modalStarBtn.addEventListener('click', () => {
      if (!this.state.currentProblemId) return;
      this.toggleStarred(this.state.currentProblemId);
    });

    // Modal Tabs
    this.dom.modalTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        this.switchModalTab(tab.dataset.tab);
      });
    });

    // Language Selector for Code
    this.dom.langBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        this.dom.langBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.state.currentLanguage = btn.dataset.lang;
        this.updateCodeDisplay();
      });
    });

    // Copy Code Button
    this.dom.copyCodeBtn.addEventListener('click', () => this.copyCurrentCode());

    // Notes auto-save
    this.dom.modalNotesTextarea.addEventListener('input', (e) => {
      if (!this.state.currentProblemId) return;
      const val = e.target.value;
      this.state.notes[this.state.currentProblemId] = val;
      this.dom.notesStatusIndicator.innerHTML = '<span style="color:var(--diff-medium);">Saving...</span>';
      
      clearTimeout(this.saveTimeout);
      this.saveTimeout = setTimeout(() => {
        this.saveState();
        if (window.roroApi && window.roroApi.isAuthenticated()) {
          window.roroApi.saveNotes(this.state.currentProblemId, val).catch(() => {});
        }
        this.dom.notesStatusIndicator.innerHTML = '<span style="color:var(--diff-easy);">✓ All changes saved</span>';
      }, 500);
    });

    // Playground Language Switcher
    if (this.dom.playgroundLangSelect) {
      this.dom.playgroundLangSelect.addEventListener('change', (e) => {
        this.state.playgroundLanguage = e.target.value;
        this.loadPlaygroundEditorCode(this.state.currentProblemId);
      });
    }

    // Playground Editor Draft Auto-Save
    if (this.dom.codePlaygroundTextarea) {
      this.dom.codePlaygroundTextarea.addEventListener('input', (e) => {
        if (!this.state.currentProblemId) return;
        const lang = this.state.playgroundLanguage || 'javascript';
        const draftKey = `${this.state.currentProblemId}:${lang}`;
        this.state.drafts[draftKey] = e.target.value;
        if (lang === 'javascript') this.state.drafts[this.state.currentProblemId] = e.target.value;
        clearTimeout(this.saveDraftTimeout);
        this.saveDraftTimeout = setTimeout(() => {
          this.saveState();
          if (window.roroApi && window.roroApi.isAuthenticated()) {
            window.roroApi.saveDraft(this.state.currentProblemId, lang, e.target.value).catch(() => {});
          }
        }, 400);
      });
    }

    // Load Reference Solution Button
    if (this.dom.loadSolutionTemplateBtn) {
      this.dom.loadSolutionTemplateBtn.addEventListener('click', () => {
        if (!this.state.currentProblemId) return;
        const prob = DSA_PROBLEMS.find(p => p.id === this.state.currentProblemId);
        const lang = this.state.playgroundLanguage || 'javascript';
        if (!prob || !prob.solutions || !prob.solutions[lang]) return;
        this.dom.codePlaygroundTextarea.value = prob.solutions[lang];
        this.state.drafts[`${this.state.currentProblemId}:${lang}`] = prob.solutions[lang];
        if (lang === 'javascript') this.state.drafts[this.state.currentProblemId] = prob.solutions[lang];
        this.saveState();
        this.showToast(`Reference ${lang.toUpperCase()} solution loaded! 💡`);
      });
    }

    // Reset Template Button
    if (this.dom.resetCodeTemplateBtn) {
      this.dom.resetCodeTemplateBtn.addEventListener('click', () => {
        if (!this.state.currentProblemId) return;
        const prob = DSA_PROBLEMS.find(p => p.id === this.state.currentProblemId);
        if (!prob) return;
        const lang = this.state.playgroundLanguage || 'javascript';
        const starter = this.getStarterCodeForLanguage(prob, lang);
        this.dom.codePlaygroundTextarea.value = starter;
        this.state.drafts[`${this.state.currentProblemId}:${lang}`] = starter;
        if (lang === 'javascript') this.state.drafts[this.state.currentProblemId] = starter;
        this.saveState();
        this.showToast('Template reset to starter code ↺');
      });
    }

    // Copy Playground Code Button
    if (this.dom.copyPlaygroundBtn) {
      this.dom.copyPlaygroundBtn.addEventListener('click', () => {
        const code = this.dom.codePlaygroundTextarea.value;
        navigator.clipboard.writeText(code).then(() => {
          this.showToast('Playground code copied to clipboard! 📋');
        }).catch(err => {
          console.error('Failed to copy: ', err);
        });
      });
    }

    // Run Code & Submit Buttons
    if (this.dom.btnRunCode) {
      this.dom.btnRunCode.addEventListener('click', () => this.handleRunCode(false));
    }
    if (this.dom.btnSubmitCode) {
      this.dom.btnSubmitCode.addEventListener('click', () => this.handleRunCode(true));
    }

    // Console Tabs Navigation
    if (this.dom.consoleTabBtns) {
      this.dom.consoleTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          this.switchConsoleTab(btn.dataset.consoleTab);
        });
      });
    }

    // Modal Header Quick Actions
    if (this.dom.modalSolveCheckbox) {
      this.dom.modalSolveCheckbox.addEventListener('change', (e) => {
        if (!this.state.currentProblemId) return;
        this.toggleSolved(this.state.currentProblemId, e.target.checked);
      });
    }

    if (this.dom.modalStarBtn) {
      this.dom.modalStarBtn.addEventListener('click', () => {
        if (!this.state.currentProblemId) return;
        this.toggleStarred(this.state.currentProblemId);
      });
    }

    // Cheatsheet Modal
    if (this.dom.openCheatsheetBtn && this.dom.cheatsheetModal) {
      this.dom.openCheatsheetBtn.addEventListener('click', () => this.openCheatsheet());
      this.dom.closeCheatsheetBtn?.addEventListener('click', () => this.dom.cheatsheetModal.close());
      this.dom.cheatsheetModal.addEventListener('click', (e) => {
        if (e.target === this.dom.cheatsheetModal) this.dom.cheatsheetModal.close();
      });
    }

    // Theory Modal
    if (this.dom.openTheoryBtn) {
      this.dom.openTheoryBtn.addEventListener('click', () => this.openTheoryModal());
    }
    if (this.dom.closeTheoryBtn) {
      this.dom.closeTheoryBtn.addEventListener('click', () => this.dom.theoryModal.close());
    }
    if (this.dom.theoryModal) {
      this.dom.theoryModal.addEventListener('click', (e) => {
        if (e.target === this.dom.theoryModal) this.dom.theoryModal.close();
      });
    }

    // Random Question Button
    this.dom.randomProblemBtn.addEventListener('click', () => this.pickRandomProblem());

    // Export & Reset
    if (this.dom.exportBtn) {
      this.dom.exportBtn.addEventListener('click', () => this.exportProgress());
    }
    if (this.dom.resetBtn) {
      this.dom.resetBtn.addEventListener('click', () => this.resetProgress());
    }

    // Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
      const isInputActive = ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName);
      if ((e.key === '/' && !isInputActive) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        if (this.dom.searchInput) {
          this.dom.searchInput.focus();
          this.dom.searchInput.select();
        }
      }

      if (e.key === 'Escape') {
        if (this.dom.problemModal && this.dom.problemModal.open) this.dom.problemModal.close();
        if (this.dom.cheatsheetModal && this.dom.cheatsheetModal.open) this.dom.cheatsheetModal.close();
      }
    });
  }

  // ==========================================================================
  // Renderers
  // ==========================================================================

  renderRoadmap() {
    const SECTION_ICONS = {
      'arrays-strings': {
        num: '01',
        bg: 'linear-gradient(135deg, #6366f1, #4338ca)',
        icon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>'
      },
      'linked-lists': {
        num: '02',
        bg: 'linear-gradient(135deg, #0284c7, #0369a1)',
        icon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>'
      },
      'stack-queue': {
        num: '03',
        bg: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
        icon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m12 2 10 5-10 5L2 7l10-5Z"></path><path d="m2 17 10 5 10-5"></path><path d="m2 12 10 5 10-5"></path></svg>'
      },
      'hashing': {
        num: '04',
        bg: 'linear-gradient(135deg, #d97706, #b45309)',
        icon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="4" y1="9" x2="20" y2="9"></line><line x1="4" y1="15" x2="20" y2="15"></line><line x1="10" y1="3" x2="8" y2="21"></line><line x1="16" y1="3" x2="14" y2="21"></line></svg>'
      },
      'searching-sorting': {
        num: '05',
        bg: 'linear-gradient(135deg, #7c3aed, #6d28d9)',
        icon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>'
      },
      'trees-bst': {
        num: '06',
        bg: 'linear-gradient(135deg, #059669, #047857)',
        icon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>'
      },
      'heap-priority-queue': {
        num: '07',
        bg: 'linear-gradient(135deg, #ea580c, #c2410c)',
        icon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>'
      },
      'graphs': {
        num: '08',
        bg: 'linear-gradient(135deg, #db2777, #be185d)',
        icon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>'
      },
      'recursion-backtracking': {
        num: '09',
        bg: 'linear-gradient(135deg, #e11d48, #be123c)',
        icon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><polyline points="3 3 3 8 8 8"></polyline></svg>'
      },
      'greedy': {
        num: '10',
        bg: 'linear-gradient(135deg, #0284c7, #0f766e)',
        icon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>'
      },
      'dynamic-programming': {
        num: '11',
        bg: 'linear-gradient(135deg, #0d9488, #0f766e)',
        icon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>'
      }
    };

    this.dom.roadmapCarousel.innerHTML = DSA_SECTIONS.map((sec, idx) => {
      const sectionProblems = DSA_PROBLEMS.filter(p => p.section === sec.id);
      const solvedCount = sectionProblems.filter(p => this.state.solved.has(p.id)).length;
      const percent = sectionProblems.length > 0 ? Math.round((solvedCount / sectionProblems.length) * 100) : 0;
      const isActive = this.state.filterCategory === sec.id;
      const cfg = SECTION_ICONS[sec.id] || {
        num: idx < 9 ? `0${idx + 1}` : `${idx + 1}`,
        bg: 'linear-gradient(135deg, #6366f1, #3b82f6)',
        icon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>'
      };

      return `
        <div class="roadmap-step-card ${isActive ? 'active' : ''}" data-section="${sec.id}" title="Filter by ${sec.name}">
          <div class="step-card-header">
            <div class="step-icon-badge" style="background: ${cfg.bg}">
              ${cfg.icon}
            </div>
            <span class="step-num">${cfg.num}</span>
            <div class="step-chevron">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </div>
          </div>
          <div class="step-title">${sec.name}</div>
          <div class="step-card-footer">
            <div class="step-progress-bar">
              <div class="step-progress-fill" style="width: ${percent}%;"></div>
            </div>
            <div class="step-count">
              <span>${solvedCount}/${sectionProblems.length} solved</span>
              <span>${percent}%</span>
            </div>
          </div>
        </div>
      `;
    }).join('');

    this.dom.roadmapCarousel.querySelectorAll('.roadmap-step-card').forEach(card => {
      card.addEventListener('click', () => {
        const secId = card.dataset.section;
        if (this.state.filterCategory === secId) {
          this.setCategoryFilter('all');
        } else {
          this.setCategoryFilter(secId);
        }
      });
    });
  }

  renderCategoryTabs() {
    const totalCount = DSA_PROBLEMS.length;
    let html = `
      <button class="cat-tab ${this.state.filterCategory === 'all' ? 'active' : ''}" data-category="all">
        All Sections <span class="cat-badge">${totalCount}</span>
      </button>
    `;

    html += DSA_SECTIONS.map(sec => {
      const count = DSA_PROBLEMS.filter(p => p.section === sec.id).length;
      const active = this.state.filterCategory === sec.id ? 'active' : '';
      return `
        <button class="cat-tab ${active}" data-category="${sec.id}">
          ${sec.name} <span class="cat-badge">${count}</span>
        </button>
      `;
    }).join('');

    this.dom.categoryTabs.innerHTML = html;

    this.dom.categoryTabs.querySelectorAll('.cat-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        this.setCategoryFilter(tab.dataset.category);
      });
    });
  }

  setCategoryFilter(catId) {
    this.state.filterCategory = catId;
    this.renderCategoryTabs();
    this.renderRoadmap();
    this.renderProblems();
  }

  getFilteredProblems() {
    return DSA_PROBLEMS.filter(prob => {
      // Category filter
      if (this.state.filterCategory !== 'all' && prob.section !== this.state.filterCategory) {
        return false;
      }

      // Difficulty filter
      if (this.state.filterDifficulty !== 'all' && prob.difficulty.toLowerCase() !== this.state.filterDifficulty.toLowerCase()) {
        return false;
      }

      // Status filter
      if (this.state.filterStatus === 'solved' && !this.state.solved.has(prob.id)) return false;
      if (this.state.filterStatus === 'unsolved' && this.state.solved.has(prob.id)) return false;
      if (this.state.filterStatus === 'starred' && !this.state.starred.has(prob.id)) return false;

      // Search query
      if (this.state.searchQuery) {
        const query = this.state.searchQuery;
        const matchesTitle = prob.title.toLowerCase().includes(query);
        const matchesPatterns = prob.patterns.some(p => p.toLowerCase().includes(query));
        const matchesCompanies = prob.companies.some(c => c.toLowerCase().includes(query));
        const matchesSection = prob.section.toLowerCase().includes(query);
        if (!matchesTitle && !matchesPatterns && !matchesCompanies && !matchesSection) {
          return false;
        }
      }

      return true;
    });
  }

  renderProblems() {
    const problems = this.getFilteredProblems();

    if (problems.length === 0) {
      const emptyHtml = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <div class="empty-state-icon">🔍</div>
          <h3>No matching questions found</h3>
          <p>Try clearing filters or searching for different keywords.</p>
          <button class="btn btn-secondary" style="margin-top: 1rem;" id="clearAllFiltersBtn">Reset All Filters</button>
        </div>
      `;
      this.dom.problemsGrid.innerHTML = emptyHtml;
      this.dom.problemsTableBody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding: 3rem;">No questions found</td></tr>`;
      
      const resetBtn = document.getElementById('clearAllFiltersBtn');
      if (resetBtn) resetBtn.addEventListener('click', () => this.resetFilters());
      return;
    }

    // Grid View
    this.dom.problemsGrid.innerHTML = problems.map(p => this.createCardHtml(p)).join('');

    // Table View
    this.dom.problemsTableBody.innerHTML = problems.map(p => this.createTableRowHtml(p)).join('');

    this.attachProblemItemListeners();
    this.updateViewMode();
  }

  createCardHtml(p) {
    const isSolved = this.state.solved.has(p.id);
    const isStarred = this.state.starred.has(p.id);
    const sec = DSA_SECTIONS.find(s => s.id === p.section);
    const diffClass = `badge-${p.difficulty.toLowerCase()}`;

    return `
      <div class="problem-card ${isSolved ? 'solved' : ''} ${isStarred ? 'starred' : ''}" data-id="${p.id}">
        <div>
          <div class="card-top">
            <div class="card-checkbox-wrap">
              <input type="checkbox" class="custom-checkbox item-checkbox" data-id="${p.id}" ${isSolved ? 'checked' : ''} title="Mark as Solved" />
              <span class="problem-num">#${p.order}</span>
            </div>
            <div class="card-actions">
              <button class="star-btn ${isStarred ? 'active' : ''}" data-id="${p.id}" title="${isStarred ? 'Starred' : 'Star for review'}">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="${isStarred ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
              </button>
            </div>
          </div>
          
          <h3 class="problem-title">${p.title}</h3>
          
          <div class="problem-meta">
            <span class="badge ${diffClass}">${p.difficulty}</span>
            <span class="badge badge-section">${sec ? sec.name : p.section}</span>
          </div>

          <div class="pattern-tags">
            ${p.patterns.map(pat => `<span class="pattern-tag">${pat}</span>`).join('')}
          </div>

          <div class="card-feature-pills" style="display: flex; gap: 0.4rem; margin-top: 0.6rem; flex-wrap: wrap;">
            <button class="pill-badge-btn" data-quick-code="${p.id}" title="Solve in Code Playground">💻 Solve</button>
            <button class="pill-badge-btn" data-quick-vis="${p.id}" title="Interactive Step-by-Step Visualizer">🎬 Visualizer</button>
            <button class="pill-badge-btn" data-quick-video="${p.id}" title="Curated Video Walkthrough">📺 Video</button>
          </div>
        </div>

        <div>
          <div class="card-footer">
            <div class="company-pills">
              ${p.companies.slice(0, 3).map(c => `<span class="company-pill">${c}</span>`).join('')}
              ${p.companies.length > 3 ? `<span class="company-pill">+${p.companies.length - 3}</span>` : ''}
            </div>
            <span class="card-explore-hint">
              Explore 
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </span>
          </div>
        </div>
      </div>
    `;
  }

  createTableRowHtml(p) {
    const isSolved = this.state.solved.has(p.id);
    const isStarred = this.state.starred.has(p.id);
    const sec = DSA_SECTIONS.find(s => s.id === p.section);
    const diffClass = `badge-${p.difficulty.toLowerCase()}`;

    return `
      <tr class="${isSolved ? 'solved' : ''}" data-id="${p.id}">
        <td style="width: 40px;">
          <input type="checkbox" class="custom-checkbox item-checkbox" data-id="${p.id}" ${isSolved ? 'checked' : ''} />
        </td>
        <td style="width: 40px;">
          <button class="star-btn ${isStarred ? 'active' : ''}" data-id="${p.id}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="${isStarred ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
          </button>
        </td>
        <td><strong>${p.title}</strong></td>
        <td><span class="badge ${diffClass}">${p.difficulty}</span></td>
        <td>${sec ? sec.name : p.section}</td>
        <td>
          <div class="company-pills">
            ${p.companies.slice(0, 2).map(c => `<span class="company-pill">${c}</span>`).join('')}
          </div>
        </td>
        <td>
          <div style="display: flex; gap: 0.35rem; align-items: center;">
            <button class="btn btn-outline" style="padding: 0.25rem 0.55rem; font-size: 0.75rem;" data-explore-id="${p.id}">
              Solution
            </button>
            <button class="btn btn-outline" style="padding: 0.25rem 0.45rem; font-size: 0.75rem;" data-quick-code="${p.id}" title="Solve in Code Playground">
              💻
            </button>
            <button class="btn btn-outline" style="padding: 0.25rem 0.45rem; font-size: 0.75rem;" data-quick-vis="${p.id}" title="Step-by-Step Visualizer">
              🎬
            </button>
            <button class="btn btn-outline" style="padding: 0.25rem 0.45rem; font-size: 0.75rem;" data-quick-video="${p.id}" title="Video Walkthrough">
              📺
            </button>
          </div>
        </td>
      </tr>
    `;
  }

  attachProblemItemListeners() {
    // Checkbox clicks (Solved toggle)
    document.querySelectorAll('.item-checkbox').forEach(cb => {
      cb.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleSolved(cb.dataset.id, cb.checked);
      });
    });

    // Star clicks (Star toggle)
    document.querySelectorAll('.star-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleStarred(btn.dataset.id);
      });
    });

    // Card click -> Open Modal
    document.querySelectorAll('.problem-card').forEach(card => {
      card.addEventListener('click', () => {
        this.openProblemModal(card.dataset.id);
      });
    });

    // Table view button clicks
    document.querySelectorAll('[data-explore-id]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.openProblemModal(btn.dataset.exploreId);
      });
    });

    // Quick Code Playground shortcut button clicks
    document.querySelectorAll('[data-quick-code]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.openProblemModal(btn.dataset.quickCode, 'tabPlayground');
      });
    });

    // Quick Visualizer shortcut button clicks
    document.querySelectorAll('[data-quick-vis]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.openProblemModal(btn.dataset.quickVis, 'tabVisualizer');
      });
    });

    // Quick Video shortcut button clicks
    document.querySelectorAll('[data-quick-video]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.openProblemModal(btn.dataset.quickVideo, 'tabVideo');
      });
    });
  }

  updateViewMode() {
    if (this.state.viewMode === 'table') {
      this.dom.problemsGrid.style.display = 'none';
      this.dom.problemsTableContainer.classList.add('active');
    } else {
      this.dom.problemsGrid.style.display = 'grid';
      this.dom.problemsTableContainer.classList.remove('active');
    }
  }

  resetFilters() {
    this.state.searchQuery = '';
    this.dom.searchInput.value = '';
    this.dom.searchClearBtn.classList.remove('visible');
    this.state.filterCategory = 'all';
    this.state.filterDifficulty = 'all';
    this.state.filterStatus = 'all';

    this.dom.difficultyPills.forEach(p => p.classList.toggle('active', p.dataset.filterDiff === 'all'));
    this.dom.statusPills.forEach(p => p.classList.toggle('active', p.dataset.filterStatus === 'all'));

    this.renderCategoryTabs();
    this.renderRoadmap();
    this.renderProblems();
  }

  // ==========================================================================
  // Problem Modal Detail View
  // ==========================================================================

  openProblemModal(probId, initialTab = 'tabOverview') {
    const prob = DSA_PROBLEMS.find(p => p.id === probId);
    if (!prob) return;

    this.state.currentProblemId = probId;
    const sec = DSA_SECTIONS.find(s => s.id === prob.section);

    // Header info
    this.dom.modalTitle.textContent = `#${prob.order}. ${prob.title}`;
    this.dom.modalSectionBadge.textContent = sec ? sec.name : prob.section;
    this.dom.modalDifficultyBadge.textContent = prob.difficulty;
    this.dom.modalDifficultyBadge.className = `badge badge-${prob.difficulty.toLowerCase()}`;
    
    this.dom.modalCompanies.innerHTML = prob.companies.map(c => `<span class="company-pill">${c}</span>`).join('');
    this.dom.modalLeetcodeLink.href = prob.leetcodeUrl;

    const isSolved = this.state.solved.has(probId);
    const isStarred = this.state.starred.has(probId);
    this.dom.modalSolveCheckbox.checked = isSolved;
    this.dom.modalStarBtn.classList.toggle('active', isStarred);

    // Overview Tab
    this.dom.modalDescription.textContent = prob.description;
    this.dom.modalExamples.innerHTML = prob.examples.map((ex, i) => `
      <div class="example-box">
        <div><span class="lbl">Input:</span> ${this.escapeHtml(ex.input)}</div>
        <div><span class="lbl">Output:</span> ${this.escapeHtml(ex.output)}</div>
        ${ex.explanation ? `<div><span class="lbl">Explanation:</span> ${this.escapeHtml(ex.explanation)}</div>` : ''}
      </div>
    `).join('');

    // Overview Constraints
    this.renderConstraints(prob);

    // Playground & Console Initialization
    const userPrefLang = (window.roroApi && window.roroApi.getUser()?.preferredLanguage) || this.state.playgroundLanguage || 'javascript';
    this.state.playgroundLanguage = ['javascript', 'python', 'java', 'cpp'].includes(userPrefLang) ? userPrefLang : 'javascript';
    if (this.dom.playgroundLangSelect) {
      this.dom.playgroundLangSelect.value = this.state.playgroundLanguage;
    }
    this.loadPlaygroundEditorCode(probId);

    // Render Test Case Tabs & Default Case
    this.renderTestCases(probId);

    // Render Submissions History
    this.renderSubmissions(probId);
    if (window.roroApi && window.roroApi.isAuthenticated()) {
      window.roroApi.getProblemSubmissions(probId).then(serverSubs => {
        if (Array.isArray(serverSubs)) {
          this.state.submissions[probId] = serverSubs.map(s => ({
            id: s.id,
            timestamp: new Date(s.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
            date: new Date(s.createdAt).toLocaleDateString(),
            status: s.status,
            language: s.language,
            passedCount: s.passedCount,
            totalCount: s.totalCount,
            runtimeMs: s.runtimeMs,
            code: s.code
          }));
          if (this.state.currentProblemId === probId) {
            this.renderSubmissions(probId);
          }
        }
      }).catch(() => {});
    }

    // Reset console results to default placeholder
    if (this.dom.testResultsSummary) {
      this.dom.testResultsSummary.innerHTML = `
        <div class="test-results-placeholder">
          Click <strong>▶ Run Code</strong> to test your solution on sample cases, or <strong>🚀 Submit</strong> to verify against all placement test cases.
        </div>
      `;
    }
    if (this.dom.stdoutContent) {
      this.dom.stdoutContent.innerHTML = `<span style="color: var(--text-muted);">// console.log() output will appear here...</span>`;
    }
    this.switchConsoleTab('consoleResults');

    // Brute Force Tab
    this.dom.modalBruteIntuition.textContent = prob.bruteForce.intuition;
    this.dom.modalBruteExplanation.textContent = prob.bruteForce.explanation;
    this.dom.modalBruteTime.textContent = prob.bruteForce.timeComplexity;
    this.dom.modalBruteSpace.textContent = prob.bruteForce.spaceComplexity;

    // Optimized Tab
    this.dom.modalOptIntuition.textContent = prob.optimized.intuition;
    this.dom.modalOptExplanation.textContent = prob.optimized.explanation;
    this.dom.modalOptTime.textContent = prob.optimized.timeComplexity;
    this.dom.modalOptSpace.textContent = prob.optimized.spaceComplexity;

    // Code Tab
    this.updateCodeDisplay();

    // Notes Tab
    const savedNote = this.state.notes[probId] || '';
    this.dom.modalNotesTextarea.value = savedNote;
    this.dom.notesStatusIndicator.innerHTML = savedNote 
      ? '<span style="color:var(--diff-easy);">✓ Notes saved</span>' 
      : '<span>Tip: Notes auto-save as you type</span>';

    // Switch to desired initial tab (Overview, Visualizer, Video, or Solutions)
    const shouldFocusEditor = initialTab === 'tabPlayground';
    const effectiveLeftTab = initialTab === 'tabPlayground' ? 'tabOverview' : initialTab;
    this.switchModalTab(effectiveLeftTab);

    this.dom.problemModal.showModal();

    if (shouldFocusEditor && this.dom.codePlaygroundTextarea) {
      setTimeout(() => {
        this.dom.codePlaygroundTextarea.focus();
      }, 100);
    }
  }

  switchModalTab(targetId) {
    if (targetId === 'tabPlayground') targetId = 'tabOverview';
    const prob = DSA_PROBLEMS.find(p => p.id === this.state.currentProblemId);
    if (!prob) return;

    this.dom.modalTabs.forEach(t => t.classList.toggle('active', t.dataset.tab === targetId));
    this.dom.tabPanes.forEach(p => p.classList.toggle('active', p.id === targetId));

    const splitContainer = document.querySelector('.modal-split-container');
    if (splitContainer) {
      splitContainer.classList.toggle('visualizer-active', targetId === 'tabVisualizer');
    }

    // Video Tab Management
    if (this.dom.modalVideoIframe) {
      if (targetId === 'tabVideo') {
        const targetUrl = prob.videoUrl || '';
        if (!this.dom.modalVideoIframe.src || !this.dom.modalVideoIframe.src.includes(targetUrl)) {
          this.dom.modalVideoIframe.src = targetUrl;
        }
      } else {
        // Clear src when switching away to prevent background audio playback
        this.dom.modalVideoIframe.src = '';
      }
    }

    // Visualizer Tab Management
    if (this.visualizer) {
      if (targetId === 'tabVisualizer') {
        this.visualizer.loadProblem(prob);
      } else {
        this.visualizer.stopPlayback();
      }
    }
  }

  updateCodeDisplay() {
    const prob = DSA_PROBLEMS.find(p => p.id === this.state.currentProblemId);
    if (!prob) return;

    const lang = this.state.currentLanguage;
    const code = prob.solutions[lang] || '// Solution in progress';
    this.dom.modalCodeSnippet.textContent = code;
  }

  copyCurrentCode() {
    const code = this.dom.modalCodeSnippet.textContent;
    navigator.clipboard.writeText(code).then(() => {
      this.showToast('Code copied to clipboard!');
    }).catch(err => {
      console.error('Failed to copy code: ', err);
    });
  }

  // ==========================================================================
  // Playground, Test Cases & Evaluation Engine
  // ==========================================================================

  renderConstraints(prob) {
    if (!this.dom.modalConstraints) return;

    const timeComp = prob.optimized ? prob.optimized.timeComplexity : 'O(N)';
    const spaceComp = prob.optimized ? prob.optimized.spaceComplexity : 'O(1)';

    const items = [];
    if (prob.section === 'arrays-strings' || prob.title.toLowerCase().includes('array')) {
      items.push('<code>1 &le; nums.length &le; 10<sup>5</sup></code>');
      items.push('<code>-10<sup>9</sup> &le; nums[i] &le; 10<sup>9</sup></code>');
    } else if (prob.section === 'linked-lists' || prob.title.toLowerCase().includes('list')) {
      items.push('The number of nodes in the list is in the range <code>[0, 5000]</code>.');
      items.push('<code>-5000 &le; Node.val &le; 5000</code>');
    } else if (prob.section === 'trees' || prob.title.toLowerCase().includes('tree')) {
      items.push('The number of nodes in the tree is in the range <code>[0, 10<sup>4</sup>]</code>.');
      items.push('<code>-10<sup>4</sup> &le; Node.val &le; 10<sup>4</sup></code>');
    } else if (prob.section === 'dynamic-programming' || prob.section === 'dp') {
      items.push('<code>1 &le; n &le; 10<sup>4</sup></code> or <code>1 &le; target &le; 10<sup>4</sup></code>');
    } else {
      items.push('<code>1 &le; input.length &le; 10<sup>5</sup></code>');
    }

    if (prob.examples && prob.examples[0] && prob.examples[0].input.includes('target')) {
      items.push('<code>-10<sup>9</sup> &le; target &le; 10<sup>9</sup></code>');
    }
    if (prob.examples && prob.examples[0] && prob.examples[0].input.includes('k =')) {
      items.push('<code>1 &le; k &le; array.length</code>');
    }

    items.push(`Expected Time Complexity: <code>${this.escapeHtml(timeComp)}</code>`);
    items.push(`Expected Space Complexity: <code>${this.escapeHtml(spaceComp)}</code>`);

    this.dom.modalConstraints.innerHTML = items.map(c => `<div class="constraint-item">${c}</div>`).join('');
  }

  renderTestCases(probId) {
    if (typeof codeRunner === 'undefined' || !this.dom.testCaseTabs) return;
    const suite = codeRunner.getTestSuite(probId);
    const cases = suite.sampleCases || [];
    this.state.activeTestCaseIndex = 0;

    if (cases.length === 0) {
      this.dom.testCaseTabs.innerHTML = `<span style="font-size:0.75rem; color:var(--text-muted); padding: 0.3rem 0;">No sample cases configured</span>`;
      if (this.dom.testCaseDetail) this.dom.testCaseDetail.innerHTML = '';
      return;
    }

    this.dom.testCaseTabs.innerHTML = cases.map((tc, idx) => `
      <button class="testcase-tab-btn ${idx === 0 ? 'active' : ''}" data-case-index="${idx}">
        Case ${idx + 1}
      </button>
    `).join('');

    this.dom.testCaseTabs.querySelectorAll('.testcase-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.caseIndex, 10);
        this.state.activeTestCaseIndex = idx;
        this.dom.testCaseTabs.querySelectorAll('.testcase-tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.renderTestCaseDetail(probId, idx);
      });
    });

    this.renderTestCaseDetail(probId, 0);
  }

  renderTestCaseDetail(probId, index) {
    if (typeof codeRunner === 'undefined' || !this.dom.testCaseDetail) return;
    const suite = codeRunner.getTestSuite(probId);
    const cases = suite.sampleCases || [];
    const tc = cases[index];
    if (!tc) {
      this.dom.testCaseDetail.innerHTML = '';
      return;
    }

    let inputDisplay = '';
    if (suite.isClassSimulation) {
      inputDisplay = `
        <div class="testcase-param-row">
          <div class="testcase-param-label">Operations:</div>
          <div class="testcase-param-val">${this.escapeHtml(JSON.stringify(tc.operations))}</div>
        </div>
        <div class="testcase-param-row">
          <div class="testcase-param-label">Arguments:</div>
          <div class="testcase-param-val">${this.escapeHtml(JSON.stringify(tc.args))}</div>
        </div>
      `;
    } else {
      inputDisplay = (tc.input || []).map((arg, i) => `
        <div class="testcase-param-row">
          <div class="testcase-param-label">Param ${i + 1}:</div>
          <div class="testcase-param-val">${this.escapeHtml(JSON.stringify(arg))}</div>
        </div>
      `).join('');
    }

    this.dom.testCaseDetail.innerHTML = `
      ${inputDisplay}
      <div class="testcase-param-row">
        <div class="testcase-param-label">Expected Output:</div>
        <div class="testcase-param-val" style="color: #34d399;">${this.escapeHtml(JSON.stringify(tc.expected))}</div>
      </div>
    `;
  }

  switchConsoleTab(tabId) {
    if (!this.dom.consoleTabBtns || !this.dom.consoleSubpanes) return;
    this.dom.consoleTabBtns.forEach(b => b.classList.toggle('active', b.dataset.consoleTab === tabId));
    this.dom.consoleSubpanes.forEach(p => p.classList.toggle('active', p.id === tabId));
  }

  async handleRunCode(isSubmit) {
    const probId = this.state.currentProblemId;
    if (!probId) return;

    const userCode = this.dom.codePlaygroundTextarea ? this.dom.codePlaygroundTextarea.value : '';
    if (!userCode.trim()) {
      this.showToast('Please enter some code first! ✍️');
      return;
    }

    const lang = this.state.playgroundLanguage || 'javascript';
    const isAuth = window.roroApi && window.roroApi.isAuthenticated();

    if (!isAuth && lang !== 'javascript') {
      this.showToast('Sign in to run Python, Java, or C++ in the isolated server sandbox!');
      if (window.roroAuthUi) window.roroAuthUi.openAuthModal('login');
      return;
    }

    if (!isAuth && isSubmit) {
      this.showToast('Sign in to submit against hidden test cases and save your streak!');
      if (window.roroAuthUi) window.roroAuthUi.openAuthModal('login');
      return;
    }

    let evalResult;
    if (isAuth) {
      this.switchConsoleTab('consoleResults');
      if (this.dom.testResultsSummary) {
        this.dom.testResultsSummary.innerHTML = `
          <div class="test-results-placeholder">
            ⏳ Executing <strong>${lang.toUpperCase()}</strong> inside isolated server sandbox...
          </div>`;
      }
      try {
        evalResult = isSubmit
          ? await window.roroApi.submitCode(probId, lang, userCode)
          : await window.roroApi.runCode(probId, lang, userCode);
      } catch (err) {
        if (this.dom.testResultsSummary) {
          this.dom.testResultsSummary.innerHTML = `
            <div class="verdict-banner failed">
              <div class="verdict-title">❌ ${this.escapeHtml(err.message)}</div>
            </div>`;
        }
        this.showToast(err.message);
        return;
      }
    } else {
      if (typeof codeRunner === 'undefined') return;
      evalResult = codeRunner.evaluate(userCode, probId, false);
    }

    // Switch console to results tab
    this.switchConsoleTab('consoleResults');

    const isAccepted = evalResult.status === 'Accepted';
    const bannerClass = isAccepted ? 'accepted' : 'failed';
    const icon = isAccepted ? '🎉' : '❌';
    const engineLabel = evalResult.executionEngine ? ` &bull; Engine: ${evalResult.executionEngine}` : '';

    let html = `
      <div class="verdict-banner ${bannerClass}">
        <div class="verdict-title">
          ${icon} ${this.escapeHtml(evalResult.status)}
        </div>
        <div class="verdict-stats">
          ${evalResult.passedCount} / ${evalResult.totalCount} Cases Passed &bull; Runtime: ${evalResult.avgRuntimeMs || '0.5'} ms${engineLabel}
        </div>
      </div>
      ${evalResult.errorMessage ? `<pre class="stdout-box" style="color:#fca5a5; margin-bottom:0.75rem;">${this.escapeHtml(evalResult.errorMessage)}</pre>` : ''}
      <div class="test-cases-result-list">
    `;

    html += (evalResult.results || []).map((r, i) => `
      <div class="tc-card ${r.passed ? 'passed' : 'failed'}">
        <div class="tc-header">
          <span>Case ${r.caseNum || (i + 1)} ${r.hidden ? '🔒 (Hidden)' : ''}</span>
          <span style="color: ${r.passed ? 'var(--diff-easy)' : 'var(--diff-hard)'};">
            ${r.passed ? '✓ Passed' : (r.error ? '⚠️ Runtime Error' : '✗ Failed')} (${r.runtimeMs || '0.1'}ms)
          </span>
        </div>
        <div class="tc-diff-grid">
          <div class="tc-label">Input:</div>
          <div class="tc-val">${this.escapeHtml(r.input)}</div>
          <div class="tc-label">Expected:</div>
          <div class="tc-val expected">${this.escapeHtml(r.expected)}</div>
          <div class="tc-label">Actual:</div>
          <div class="tc-val ${r.passed ? 'actual-pass' : 'actual-fail'}">${this.escapeHtml(r.actual)}</div>
        </div>
      </div>
    `).join('');

    html += `</div>`;
    if (this.dom.testResultsSummary) {
      this.dom.testResultsSummary.innerHTML = html;
    }

    // Collect stdout logs across test cases
    const allLogs = [];
    evalResult.results.forEach((r, idx) => {
      if (r.logs && r.logs.length > 0) {
        allLogs.push(`[Case ${idx + 1} Logs]\n` + r.logs.join('\n'));
      }
    });

    if (this.dom.stdoutContent) {
      if (allLogs.length > 0) {
        this.dom.stdoutContent.innerHTML = this.escapeHtml(allLogs.join('\n\n'));
      } else {
        this.dom.stdoutContent.innerHTML = `<span style="color: var(--text-muted);">// No console.log() output recorded for this run</span>`;
      }
    }

    if (isSubmit) {
      const submission = {
        id: evalResult.submissionId || ('sub_' + Date.now()),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        date: new Date().toLocaleDateString(),
        status: evalResult.status,
        language: lang,
        passedCount: evalResult.passedCount,
        totalCount: evalResult.totalCount,
        runtimeMs: evalResult.avgRuntimeMs || '0.5',
        code: userCode
      };

      if (!this.state.submissions[probId]) {
        this.state.submissions[probId] = [];
      }
      this.state.submissions[probId].unshift(submission);
      this.saveState();
      this.renderSubmissions(probId);

      if (isAccepted) {
        this.toggleSolved(probId, true, true);
        this.showToast('Accepted 🎉 Problem marked as completed & streak updated!');
      } else {
        this.showToast(`${evalResult.status}: ${evalResult.passedCount}/${evalResult.totalCount} passed.`);
      }
      if (isAuth) {
        window.roroApi.getMe().catch(() => {});
      }
    } else {
      if (isAccepted) {
        this.showToast('Sample test cases passed! Ready to Submit 🚀');
      } else {
        this.showToast('Sample test cases failed. Debug and try again ❌');
      }
    }
  }

  renderSubmissions(probId) {
    const list = this.state.submissions[probId] || [];
    if (this.dom.submissionsCountBadge) {
      this.dom.submissionsCountBadge.textContent = list.length;
    }

    if (!this.dom.submissionsList) return;

    if (list.length === 0) {
      this.dom.submissionsList.innerHTML = `
        <div style="color: var(--text-muted); font-size: 0.85rem; text-align: center; padding: 1.5rem 1rem;">
          No submissions yet. Submit your code to build a verified solution history!
        </div>
      `;
      return;
    }

    this.dom.submissionsList.innerHTML = list.map((sub, idx) => `
      <div class="submission-item">
        <div class="sub-left">
          <div class="sub-status ${sub.status === 'Accepted' ? 'accepted' : 'failed'}">
            ${sub.status === 'Accepted' ? '✓ Accepted' : '✗ ' + sub.status}
          </div>
          <div class="sub-meta">
            ${sub.language ? `<span style="text-transform:uppercase; font-weight:700; color:var(--accent-cyan);">${sub.language}</span> &bull; ` : ''}${sub.date} at ${sub.timestamp} &bull; ${sub.passedCount}/${sub.totalCount} passed &bull; ${sub.runtimeMs}ms
          </div>
        </div>
        <div class="sub-right">
          <button class="btn btn-outline" style="font-size: 0.72rem; padding: 0.2rem 0.5rem;" data-load-sub-idx="${idx}">
            Load Code
          </button>
        </div>
      </div>
    `).join('');

    this.dom.submissionsList.querySelectorAll('[data-load-sub-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.loadSubIdx, 10);
        const sub = list[idx];
        if (sub && sub.code) {
          if (this.dom.codePlaygroundTextarea) {
            this.dom.codePlaygroundTextarea.value = sub.code;
          }
          this.state.drafts[probId] = sub.code;
          this.saveState();
          this.showToast('Submitted code loaded into playground! 💻');
          this.switchConsoleTab('consoleResults');
        }
      });
    });
  }

  // ==========================================================================
  // Toggle Actions & Stats
  // ==========================================================================

  toggleSolved(id, forceState, skipApiSync = false) {
    const willBeSolved = forceState !== undefined ? forceState : !this.state.solved.has(id);
    if (willBeSolved) {
      this.state.solved.add(id);
      if (!skipApiSync) this.showToast('Question marked as Solved! 🎉');
    } else {
      this.state.solved.delete(id);
    }
    this.saveState();
    this.updateStats();
    this.renderRoadmap();
    this.renderProblems();

    if (this.state.currentProblemId === id) {
      this.dom.modalSolveCheckbox.checked = willBeSolved;
    }
    if (!skipApiSync && window.roroApi && window.roroApi.isAuthenticated()) {
      window.roroApi.toggleSolved(id, willBeSolved).then(() => window.roroApi.getMe()).catch(() => {});
    }
  }

  toggleStarred(id) {
    const isStarred = this.state.starred.has(id);
    if (isStarred) {
      this.state.starred.delete(id);
    } else {
      this.state.starred.add(id);
      this.showToast('Question starred for review ⭐');
    }
    this.saveState();
    this.renderProblems();

    if (this.state.currentProblemId === id) {
      this.dom.modalStarBtn.classList.toggle('active', !isStarred);
    }
    if (window.roroApi && window.roroApi.isAuthenticated()) {
      window.roroApi.toggleStarred(id, !isStarred).catch(() => {});
    }
  }

  initCloudSync() {
    if (!window.roroApi) return;
    window.addEventListener('roro:auth-changed', (e) => {
      if (e.detail && e.detail.accessToken && e.detail.user) {
        this.syncAndPullCloudProgress();
      }
    });
    if (window.roroApi.isAuthenticated()) {
      this.syncAndPullCloudProgress();
    }
  }

  async syncAndPullCloudProgress() {
    if (!window.roroApi || !window.roroApi.isAuthenticated()) return;
    try {
      const hasLocal = this.state.solved.size > 0 || this.state.starred.size > 0 || Object.keys(this.state.notes).length > 0;
      const list = hasLocal
        ? await window.roroApi.syncProgress({
            solvedIds: Array.from(this.state.solved),
            starredIds: Array.from(this.state.starred),
            notes: this.state.notes,
            drafts: this.state.drafts
          })
        : await window.roroApi.getProgress();

      if (Array.isArray(list)) {
        this.state.solved = new Set(list.filter(p => p.solved).map(p => p.problemId));
        this.state.starred = new Set(list.filter(p => p.starred).map(p => p.problemId));
        list.forEach(p => {
          if (p.notes) this.state.notes[p.problemId] = p.notes;
          if (p.drafts) {
            Object.entries(p.drafts).forEach(([lang, code]) => {
              this.state.drafts[`${p.problemId}:${lang}`] = code;
              if (lang === 'javascript') this.state.drafts[p.problemId] = code;
            });
          }
        });
        this.saveState();
        this.updateStats();
        this.renderRoadmap();
        this.renderProblems();
      }
    } catch (e) {
      console.warn('Cloud sync skipped:', e.message);
    }
  }

  loadPlaygroundEditorCode(probId) {
    if (!this.dom.codePlaygroundTextarea || !probId) return;
    const prob = DSA_PROBLEMS.find(p => p.id === probId);
    if (!prob) return;
    const lang = this.state.playgroundLanguage || 'javascript';
    const draft = this.state.drafts[`${probId}:${lang}`] ?? (lang === 'javascript' ? this.state.drafts[probId] : undefined);
    this.dom.codePlaygroundTextarea.value = draft !== undefined && draft !== null
      ? draft
      : this.getStarterCodeForLanguage(prob, lang);
  }

  getStarterCodeForLanguage(prob, lang) {
    if (lang === 'javascript') {
      return typeof codeRunner !== 'undefined' ? codeRunner.getStarterCode(prob) : '';
    }
    const sol = (prob.solutions && prob.solutions[lang]) || '';
    if (lang === 'python') {
      const clsMatch = sol.match(/class\s+([A-Za-z0-9_]+)\s*:/);
      if (clsMatch) return `# ${prob.title}\nclass ${clsMatch[1]}:\n    def __init__(self):\n        pass\n`;
      const fnMatch = sol.match(/def\s+([A-Za-z0-9_]+)\s*\(([^)]*)\)(?:\s*->\s*([^:]+))?\s*:/);
      if (fnMatch) {
        const ret = fnMatch[3] ? ` -> ${fnMatch[3].trim()}` : '';
        return `# ${prob.title}\ndef ${fnMatch[1]}(${fnMatch[2]})${ret}:\n    # Write your code here\n    pass\n`;
      }
    }
    if (lang === 'java') {
      const sigMatch = sol.match(/public\s+([A-Za-z0-9_<>\[\],\s]+?)\s+([A-Za-z0-9_]+)\s*\(([^)]*)\)\s*\{/);
      if (sigMatch && sigMatch[2] !== 'Solution') {
        return `// ${prob.title}\npublic class Solution {\n    public ${sigMatch[1].trim()} ${sigMatch[2]}(${sigMatch[3]}) {\n        // Write your code here\n        \n    }\n}\n`;
      }
      return `// ${prob.title}\npublic class Solution {\n    // Write your solution here\n}\n`;
    }
    if (lang === 'cpp') {
      const lines = sol.split('\n');
      const sigLine = lines.find(l => /^\s*[A-Za-z0-9_<>\*\s&]+\s+[A-Za-z0-9_]+\s*\([^)]*\)\s*\{/.test(l) && !l.includes('class ') && !l.includes('struct '));
      if (sigLine) {
        return `// ${prob.title}\n${sigLine.replace(/\{.*/, '').trim()} {\n    // Write your code here\n    \n}\n`;
      }
    }
    return `// ${prob.title} (${lang})\n`;
  }

  updateStats() {
    const total = DSA_PROBLEMS.length;
    const solved = this.state.solved.size;
    const percent = total > 0 ? Math.round((solved / total) * 100) : 0;

    // Calculate circumference of circle with r=40: 2 * pi * 40 ≈ 251.2
    const circumference = 251.2;
    const offset = circumference - (percent / 100) * circumference;

    if (this.dom.overallProgressCircle) {
      this.dom.overallProgressCircle.style.strokeDashoffset = offset;
    }
    if (this.dom.overallProgressPercent) {
      this.dom.overallProgressPercent.textContent = `${percent}%`;
    }
    if (this.dom.totalSolvedCount) {
      this.dom.totalSolvedCount.textContent = `${solved}/${total} Completed`;
    }

    // Difficulty breakdowns
    const easyTotal = DSA_PROBLEMS.filter(p => p.difficulty === 'Easy').length;
    const easySolved = DSA_PROBLEMS.filter(p => p.difficulty === 'Easy' && this.state.solved.has(p.id)).length;
    
    const medTotal = DSA_PROBLEMS.filter(p => p.difficulty === 'Medium').length;
    const medSolved = DSA_PROBLEMS.filter(p => p.difficulty === 'Medium' && this.state.solved.has(p.id)).length;

    const hardTotal = DSA_PROBLEMS.filter(p => p.difficulty === 'Hard').length;
    const hardSolved = DSA_PROBLEMS.filter(p => p.difficulty === 'Hard' && this.state.solved.has(p.id)).length;

    if (this.dom.easySolvedCount) this.dom.easySolvedCount.textContent = `${easySolved}/${easyTotal}`;
    if (this.dom.medSolvedCount) this.dom.medSolvedCount.textContent = `${medSolved}/${medTotal}`;
    if (this.dom.hardSolvedCount) this.dom.hardSolvedCount.textContent = `${hardSolved}/${hardTotal}`;

    const easyPercent = easyTotal > 0 ? Math.round((easySolved / easyTotal) * 100) : 0;
    const medPercent = medTotal > 0 ? Math.round((medSolved / medTotal) * 100) : 0;
    const hardPercent = hardTotal > 0 ? Math.round((hardSolved / hardTotal) * 100) : 0;

    if (this.dom.easyProgressBar) this.dom.easyProgressBar.style.width = `${easyPercent}%`;
    if (this.dom.medProgressBar) this.dom.medProgressBar.style.width = `${medPercent}%`;
    if (this.dom.hardProgressBar) this.dom.hardProgressBar.style.width = `${hardPercent}%`;
  }

  pickRandomProblem() {
    // Prefer unsolved questions if available
    const unsolved = DSA_PROBLEMS.filter(p => !this.state.solved.has(p.id));
    const pool = unsolved.length > 0 ? unsolved : DSA_PROBLEMS;
    const random = pool[Math.floor(Math.random() * pool.length)];
    this.openProblemModal(random.id);
    this.showToast(`Picked random: ${random.title} 🎲`);
  }

  // ==========================================================================
  // Cheatsheet & Tips Modal
  // ==========================================================================

  openCheatsheet() {
    let html = `
      <div style="background: rgba(99, 102, 241, 0.08); border: 1px solid rgba(99, 102, 241, 0.2); border-radius: 8px; padding: 1.25rem; margin-bottom: 1.5rem;">
        <h3 style="color: var(--accent-cyan); margin-bottom: 0.5rem;">📌 ${CHEATSHEET_DATA.goldenRule.title}</h3>
        <p style="font-style: italic; font-weight: 600; margin-bottom: 1rem; color: var(--text-primary);">"${CHEATSHEET_DATA.goldenRule.quote}"</p>
        <div style="display: flex; flex-direction: column; gap: 0.5rem;">
          ${CHEATSHEET_DATA.goldenRule.steps.map(s => `
            <div><strong>${s.step}:</strong> <span style="color: var(--text-secondary);">${s.desc}</span></div>
          `).join('')}
        </div>
      </div>

      <h3 style="margin-bottom: 1rem;">⚡ Top 8 Placement Algorithm Patterns</h3>
    `;

    html += CHEATSHEET_DATA.patterns.map(pat => `
      <div class="cheatsheet-pattern-card">
        <div class="pattern-title">${pat.name}</div>
        <div class="pattern-when"><strong>When to use:</strong> ${pat.whenToUse}</div>
        <pre class="pattern-code"><code>${this.escapeHtml(pat.template)}</code></pre>
      </div>
    `).join('');

    this.dom.cheatsheetContent.innerHTML = html;
    this.dom.cheatsheetModal.showModal();
  }

  // ==========================================================================
  // 15 Must-Know Placement Theory Modal
  // ==========================================================================

  openTheoryModal() {
    if (!this.dom.theoryContent || typeof THEORY_QUESTIONS === 'undefined') return;

    let html = `
      <div style="margin-bottom: 1.5rem; background: rgba(234, 179, 8, 0.08); border: 1px solid rgba(234, 179, 8, 0.25); border-radius: 8px; padding: 1.25rem;">
        <h3 style="color: #facc15; margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.5rem;">
          <span>🎯</span> 15 Must-Know Placement Theory Questions (★★★)
        </h3>
        <p style="color: var(--text-secondary); font-size: 0.9rem; line-height: 1.5; margin: 0;">
          Critical fundamental conceptual questions frequently asked during technical rounds at Google, Amazon, Microsoft, and top tier product firms. Click on any question to expand comprehensive interview answers, asymptotic derivations, and comparison tables.
        </p>
      </div>
      <div class="theory-accordion" style="display: flex; flex-direction: column; gap: 0.85rem;">
    `;

    html += THEORY_QUESTIONS.map(q => `
      <details class="theory-card" style="background: var(--bg-card); border: 1px solid var(--border-color); border-radius: 8px; padding: 1rem 1.25rem;">
        <summary style="font-weight: 700; cursor: pointer; color: var(--text-primary); display: flex; align-items: center; justify-content: space-between; user-select: none;">
          <div style="display: flex; align-items: center; gap: 0.75rem;">
            <span style="background: rgba(99, 102, 241, 0.15); color: var(--accent-indigo); font-size: 0.75rem; font-weight: 800; padding: 0.2rem 0.6rem; border-radius: 999px;">Q${q.order}</span>
            <span>${q.title}</span>
          </div>
          <span style="color: #eab308; font-size: 0.85rem; font-weight: 700; white-space: nowrap; margin-left: 0.5rem;">${q.priority}</span>
        </summary>
        <div style="margin-top: 1rem; border-top: 1px solid var(--border-color); padding-top: 1rem; font-size: 0.92rem; line-height: 1.6; color: var(--text-secondary);">
          <div style="font-weight: 600; color: var(--accent-cyan); margin-bottom: 0.75rem;">💡 ${q.summary}</div>
          <div class="markdown-body" style="background: transparent; color: var(--text-primary);">
            ${q.content.replace(/\\n/g, '<br>')
                       .replace(/#{3}\s*(.*)/g, '<h4 style="color:var(--text-primary); margin: 0.9rem 0 0.4rem; font-size: 1rem;">$1</h4>')
                       .replace(/#{4}\s*(.*)/g, '<h5 style="color:var(--accent-indigo); margin: 0.75rem 0 0.3rem;">$1</h5>')
                       .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                       .replace(/`([^`]+)`/g, '<code style="background:rgba(255,255,255,0.06); padding:0.15rem 0.4rem; border-radius:4px; font-family:var(--font-mono); font-size:0.85em;">$1</code>')}
          </div>
        </div>
      </details>
    `).join('');

    html += `</div>`;
    this.dom.theoryContent.innerHTML = html;
    this.dom.theoryModal.showModal();
  }

  // ==========================================================================
  // Export & Reset
  // ==========================================================================

  exportProgress() {
    const data = {
      timestamp: new Date().toISOString(),
      solvedCount: this.state.solved.size,
      totalCount: DSA_PROBLEMS.length,
      solvedIds: Array.from(this.state.solved),
      starredIds: Array.from(this.state.starred),
      notes: this.state.notes,
      drafts: this.state.drafts,
      submissions: this.state.submissions
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dsa_placement_progress_${new Date().toISOString().slice(0,10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    this.showToast('Progress exported successfully 💾');
  }

  resetProgress() {
    if (confirm('Are you sure you want to reset all your progress, solved marks, and notes? This cannot be undone.')) {
      this.state.solved.clear();
      this.state.starred.clear();
      this.state.notes = {};
      this.state.drafts = {};
      this.state.submissions = {};
      this.saveState();
      this.updateStats();
      this.renderRoadmap();
      this.renderProblems();
      this.showToast('All progress reset to zero.');
    }
  }

  // Toast Notification
  showToast(message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(12px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 2500);
  }

  escapeHtml(str) {
    if (!str) return '';
    return str.replace(/&/g, '&amp;')
              .replace(/</g, '&lt;')
              .replace(/>/g, '&gt;')
              .replace(/"/g, '&quot;')
              .replace(/'/g, '&#039;');
  }
}

if (typeof window !== 'undefined') {
  window.DSAPlacementApp = DSAPlacementApp;
}

// Instantiate on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  window.app = new DSAPlacementApp();
});

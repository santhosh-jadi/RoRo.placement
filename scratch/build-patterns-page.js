const fs = require('fs');
const path = require('path');

const { PATTERNS_1_TO_5 } = require('./patterns-data-1-5.js');
const { PATTERNS_6_TO_10 } = require('./patterns-data-6-10.js');
const { PATTERNS_11_TO_15 } = require('./patterns-data-11-15.js');
const { PATTERNS_16_TO_20 } = require('./patterns-data-16-20.js');
const { PATTERNS_DECISION_MATRIX } = require('./patterns-decision-matrix.js');
const { GFG_PATTERNS_ENRICHMENTS } = require('./gfg-patterns-enrichments.js');

const allPatterns = [
  ...PATTERNS_1_TO_5,
  ...PATTERNS_6_TO_10,
  ...PATTERNS_11_TO_15,
  ...PATTERNS_16_TO_20
];

// Merge GFG enrichments into patterns
for (const p of allPatterns) {
  if (GFG_PATTERNS_ENRICHMENTS[p.id]) {
    Object.assign(p, GFG_PATTERNS_ENRICHMENTS[p.id]);
  }
}

function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
}

function renderPatternSection(p) {
  const videoBadge = p.videoFeatured
    ? `<span class="pattern-tag-video">⭐ Core Interview Pattern</span>`
    : `<span class="pattern-num-tag" style="background: #64748b;">Advanced Companion</span>`;

  return `
    <section id="${p.id}" class="pattern-section ${p.videoFeatured ? 'video-pattern' : ''}" data-category="${p.category}">
      <div class="pattern-header">
        <div class="pattern-title-wrap">
          <div class="pattern-badge-row">
            <span class="pattern-num-tag">PATTERN ${p.num}</span>
            ${videoBadge}
            <span class="badge badge-${p.difficulty.toLowerCase()}">${p.difficulty}</span>
            <span style="font-size: 0.78rem; font-weight: 600; color: var(--text-muted);">📊 Frequency: ${p.frequency}</span>
          </div>
          <h2 class="pattern-heading">${p.title}</h2>
          <p style="font-size: 0.95rem; color: var(--accent-cyan); font-weight: 600; margin-top: 0.25rem;">
            ${p.tagline}
          </p>
        </div>
      </div>

      <!-- Core Mental Model -->
      <div style="margin-bottom: 1.5rem;">
        <h4 style="font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted); margin-bottom: 0.4rem;">
          💡 Core Intuition & Mental Model
        </h4>
        <p style="font-size: 0.92rem; line-height: 1.65; color: var(--text-secondary);">
          ${p.mentalModel}
        </p>

        ${p.gfgAnalogy ? `
        <div class="concept-analogy-box">
          <div class="concept-analogy-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>
            Intuitive Mental Model & Real-World Analogy
          </div>
          <p class="concept-analogy-text">${p.gfgAnalogy}</p>
        </div>` : ''}
      </div>

      <!-- Recognition Signals & Trigger Keywords -->
      <div class="trigger-callout-box">
        <div class="trigger-callout-title">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
          How to Recognize in an Interview (Trigger Signals)
        </div>
        <p style="font-size: 0.85rem; color: var(--text-secondary);">
          If an interview problem prompt mentions or implies any of the following, immediately reach for this pattern:
        </p>
        <div class="trigger-tags-list">
          ${p.triggerKeywords.map(k => `<span class="trigger-chip">${escapeHtml(k)}</span>`).join('')}
        </div>

        ${p.gfgChecklist ? `
        <div class="concept-checklist-box">
          <div class="concept-checklist-title">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"></path><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg>
            3-Question Recognition Checklist
          </div>
          ${p.gfgChecklist.map(item => `
            <div class="concept-checklist-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
              <span>${escapeHtml(item)}</span>
            </div>
          `).join('')}
        </div>` : ''}
      </div>

      <!-- Step-by-Step Blueprint -->
      <div style="margin: 1.75rem 0;">
        <h4 style="font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted); margin-bottom: 0.75rem;">
          📋 Step-by-Step Algorithmic Blueprint
        </h4>
        <div class="step-blueprint-grid">
          ${p.steps.map((s, idx) => `
            <div class="step-blueprint-item">
              <div class="step-circle">${idx + 1}</div>
              <div class="step-content">
                <div class="step-title">${escapeHtml(s.title)}</div>
                <div class="step-desc">${escapeHtml(s.desc)}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- ASCII Visual Architecture & State Trace -->
      <div class="ascii-visual-container">
        <div class="ascii-visual-header">
          <span>VISUAL EXECUTION TRACE & MEMORY STATE</span>
          <span style="color: var(--accent-cyan);">ASCII State Trace</span>
        </div>
        <pre class="ascii-visual-body">${escapeHtml(p.asciiDiagram.trim())}</pre>
      </div>

      <!-- Multi-Language Code Templates with Tabs -->
      <div class="code-template-box">
        <div class="code-template-header">
          <div class="lang-tabs-group">
            <button class="lang-tab-btn active" data-lang="java">Java Template</button>
            <button class="lang-tab-btn" data-lang="cpp">C++ Template</button>
            <button class="lang-tab-btn" data-lang="python">Python Template</button>
            <button class="lang-tab-btn" data-lang="javascript">JavaScript Template</button>
          </div>
          <button class="copy-template-btn" title="Copy code to clipboard">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
            <span>Copy Template</span>
          </button>
        </div>

        <div class="code-tab-pane active" data-lang="java">
          <pre class="code-snippet-pre"><code>${escapeHtml(p.templates.java)}</code></pre>
        </div>
        <div class="code-tab-pane" data-lang="cpp">
          <pre class="code-snippet-pre"><code>${escapeHtml(p.templates.cpp)}</code></pre>
        </div>
        <div class="code-tab-pane" data-lang="python">
          <pre class="code-snippet-pre"><code>${escapeHtml(p.templates.python)}</code></pre>
        </div>
        <div class="code-tab-pane" data-lang="javascript">
          <pre class="code-snippet-pre"><code>${escapeHtml(p.templates.javascript)}</code></pre>
        </div>
      </div>

      <!-- Detailed Dry-Run State Table -->
      <div style="margin: 1.75rem 0;">
        <h4 style="font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted); margin-bottom: 0.5rem;">
          🔍 Step-by-Step Dry-Run Trace: <span style="color: var(--text-primary); text-transform: none;">${escapeHtml(p.dryRun.problem)}</span>
        </h4>
        <div class="dryrun-table-wrap">
          <table class="dryrun-table">
            <thead>
              <tr>
                ${p.dryRun.headers.map(h => `<th>${escapeHtml(h)}</th>`).join('')}
              </tr>
            </thead>
            <tbody>
              ${p.dryRun.rows.map(row => `
                <tr>
                  ${row.map(cell => `<td>${escapeHtml(cell)}</td>`).join('')}
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Complexity Profile -->
      <div style="margin: 1.5rem 0;">
        <h4 style="font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted); margin-bottom: 0.5rem;">
          ⚡ Complexity Profile Guarantees
        </h4>
        <div class="pattern-complexity-grid">
          <div class="complexity-card">
            <div class="complexity-label">Best Time</div>
            <div class="complexity-value">${p.complexity.best}</div>
          </div>
          <div class="complexity-card">
            <div class="complexity-label">Average Time</div>
            <div class="complexity-value">${p.complexity.average}</div>
          </div>
          <div class="complexity-card">
            <div class="complexity-label">Worst Time</div>
            <div class="complexity-value">${p.complexity.worst}</div>
          </div>
          <div class="complexity-card">
            <div class="complexity-label">Auxiliary Space</div>
            <div class="complexity-value">${p.complexity.auxSpace}</div>
          </div>
        </div>
      <!-- Top Company Canonical Interview Suite -->
      ${p.gfgProblems ? `
      <div class="concept-must-do-box" style="margin: 1.5rem 0;">
        <div class="concept-must-do-header">
          <div class="concept-must-do-title">
            ⭐ Top Company Canonical Interview Suite
          </div>
          <span style="font-size: 0.78rem; color: var(--text-muted);">High-Frequency Tier-1 & FAANG Interview Set</span>
        </div>
        <table class="concept-table">
          <thead>
            <tr>
              <th>Problem</th>
              <th>Difficulty</th>
              <th>Top Companies</th>
              <th>Core Solution Key & Intuition</th>
            </tr>
          </thead>
          <tbody>
            ${p.gfgProblems.map(gp => `
              <tr>
                <td style="font-weight: 600; color: var(--text-primary);">${escapeHtml(gp.title)}</td>
                <td><span class="badge badge-${gp.diff.toLowerCase()}">${escapeHtml(gp.diff)}</span></td>
                <td>${gp.companies.map(c => `<span class="company-badge company-${c.toLowerCase()}">${escapeHtml(c)}</span>`).join('')}</td>
                <td style="font-size: 0.83rem; color: var(--text-secondary);">${escapeHtml(gp.trick)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>` : ''}

      <!-- Senior Interview Follow-Ups & Variations -->
      ${p.gfgFollowups ? `
      <div class="concept-followup-box">
        <div class="concept-followup-title">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
          Senior Interviewer Follow-Ups & Edge Variations
        </div>
        <ul class="concept-followup-list">
          ${p.gfgFollowups.map(fu => `<li>${escapeHtml(fu)}</li>`).join('')}
        </ul>
      </div>` : ''}

      <!-- Benchmark Placement Problems -->
      <div style="margin: 1.5rem 0;">
        <h4 style="font-size: 0.88rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted); margin-bottom: 0.5rem;">
          🎯 Benchmark Placement Practice Problems
        </h4>
        <div class="benchmark-chips-grid">
          ${p.benchmarkProblems.map(b => `
            <a href="index.html" class="benchmark-chip" title="Practice on 140 Questions Arena">
              <span class="diff-dot ${b.diff}"></span>
              <span>${escapeHtml(b.title)}</span>
              <span style="font-size: 0.72rem; color: var(--text-muted);">(${b.id})</span>
            </a>
          `).join('')}
        </div>
      </div>

      <!-- Pitfalls & Edge Cases -->
      <div style="margin-top: 1.5rem; background: rgba(239, 68, 68, 0.06); border: 1px solid rgba(239, 68, 68, 0.2); border-left: 4px solid #ef4444; border-radius: var(--radius-sm); padding: 1rem 1.25rem;">
        <div style="font-weight: 700; color: #f87171; font-size: 0.86rem; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.4rem;">
          ⚠️ Critical Traps & Interview Pitfalls
        </div>
        <ul style="margin: 0; padding-left: 1.25rem; font-size: 0.85rem; color: var(--text-secondary); line-height: 1.55;">
          ${p.pitfalls.map(pf => `<li>${escapeHtml(pf)}</li>`).join('')}
        </ul>
      </div>
    </section>
  `;
}

function buildHtml() {
  const sidebarLinksVideo = allPatterns
    .filter(p => p.videoFeatured)
    .map(p => `
      <a href="#${p.id}" class="sidebar-link video-featured">
        <span>${p.title}</span>
        <span class="pattern-num-badge">P${p.num} ⭐</span>
      </a>
    `).join('');

  const sidebarLinksCompanion = allPatterns
    .filter(p => !p.videoFeatured)
    .map(p => `
      <a href="#${p.id}" class="sidebar-link">
        <span>${p.title}</span>
        <span class="pattern-num-badge">P${p.num}</span>
      </a>
    `).join('');

  const patternSectionsHtml = allPatterns.map(renderPatternSection).join('\n');

  const summaryRowsHtml = PATTERNS_DECISION_MATRIX.summaryTable.map(s => `
    <tr>
      <td style="font-weight: 700; color: var(--accent-cyan);">P${s.num}</td>
      <td style="font-weight: 600; color: var(--text-primary);">${s.name} ${s.video ? '<span style="color:#f472b6;">⭐</span>' : ''}</td>
      <td style="font-size: 0.8rem; color: var(--text-secondary);">${escapeHtml(s.bestFor)}</td>
      <td style="font-family: var(--font-mono); color: #34d399;">${s.time}</td>
      <td style="font-family: var(--font-mono); color: #fbbf24;">${s.space}</td>
    </tr>
  `).join('');

  const fullHtml = `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Master DSA Interview Patterns | Step-by-Step Placement Guide</title>
  <meta name="description" content="12 DSA Interview Patterns You Must Master + 8 Advanced Placement Patterns. Detailed step-by-step algorithms, visual ASCII traces, code templates in Java, C++, Python, JS, and dry-run tables." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="css/styles.css" />
  <link rel="stylesheet" href="css/patterns.css" />
</head>
<body>
  <!-- Global Top Navigation Bar -->
  <header class="app-header">
    <div class="header-container">
      <a href="index.html" class="brand" style="text-decoration: none;">
        <div class="brand-icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="16 18 22 12 16 6"></polyline>
            <polyline points="8 6 2 12 8 18"></polyline>
          </svg>
        </div>
        <div class="brand-text-wrap">
          <div class="brand-title">
            <span>DSA Placement Sheet</span>
            <span class="brand-pro-badge" style="background: linear-gradient(135deg, #ec4899, #8b5cf6);">Patterns Master</span>
          </div>
          <div class="brand-subtitle">Step-by-Step Algorithmic Blueprints</div>
        </div>
      </a>

      <div class="nav-actions">
        <a href="index.html" class="btn btn-outline nav-btn" title="Back to 140 Questions Practice Arena" style="text-decoration: none;">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="16 18 22 12 16 6"></polyline>
            <polyline points="8 6 2 12 8 18"></polyline>
          </svg>
          <span>Practice Arena (140)</span>
        </a>

        <a href="prepare.html" class="btn btn-outline nav-btn" title="Master DSA Study Guide & Exam Prep" style="text-decoration: none; border-color: rgba(99, 102, 241, 0.4); color: #a5b4fc;">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
            <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
          </svg>
          <span>Prepare Guide</span>
        </a>

        <a href="patterns.html" class="btn btn-primary nav-btn" title="Current Page: Master DSA Patterns" style="background: linear-gradient(135deg, #ec4899, #8b5cf6); border: none;">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
          </svg>
          <span>12+8 Patterns</span>
        </a>

        <button id="themeToggleBtn" class="theme-toggle-btn" title="Toggle Light/Dark Theme" aria-label="Toggle Theme">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="5"></circle>
            <line x1="12" y1="1" x2="12" y2="3"></line>
            <line x1="12" y1="21" x2="12" y2="23"></line>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
            <line x1="1" y1="12" x2="3" y2="12"></line>
            <line x1="21" y1="12" x2="23" y2="12"></line>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
          </svg>
        </button>
      </div>
    </div>
  </header>

  <!-- Main Layout Grid -->
  <div class="patterns-page-layout">
    <!-- Sticky Sidebar Table of Contents -->
    <aside class="patterns-sidebar">
      <div class="sidebar-search-box">
        <svg class="sidebar-search-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <input type="text" id="sidebarSearchInput" class="sidebar-search-input" placeholder="Filter patterns & keywords..." aria-label="Filter patterns" />
      </div>

      <nav class="sidebar-toc">
        <a href="#decision-tree" class="sidebar-link active">
          <span>Decision Flowchart</span>
          <span class="pattern-num-badge">MAP</span>
        </a>

        <div class="sidebar-group-title">
          <span>⭐ 12 Core Interview Patterns</span>
        </div>
        ${sidebarLinksVideo}

        <div class="sidebar-group-title">
          <span>🚀 8 Advanced Companion Patterns</span>
        </div>
        ${sidebarLinksCompanion}
      </nav>
    </aside>

    <!-- Main Content Pane -->
    <main class="patterns-content">
      <!-- Hero Banner -->
      <section class="pattern-hero-banner">
        <h1 class="pattern-hero-title">12 Master DSA Interview Patterns<br /><span style="font-size: 1.8rem; font-weight: 700; color: #818cf8;">+ 8 Advanced Placement Coding Blueprints</span></h1>

        <p class="pattern-hero-subtitle">
          Stop memorizing random DSA problems. Learn the <strong>patterns</strong> behind them. Each pattern below provides an end-to-end masterclass: intuitive mental model, interview trigger keywords, step-by-step algorithms, ASCII state traces, multi-language templates (Java, C++, Python, JS), dry-run tables, complexity profiles, and interview edge cases.
        </p>

        <!-- Category Filter Pills -->
        <div class="pattern-quick-nav">
          <button class="quick-nav-pill active" data-filter="all">All Patterns (20)</button>
          <button class="quick-nav-pill" data-filter="video">⭐ Core Patterns (12)</button>
          <button class="quick-nav-pill" data-filter="arrays">Arrays & Strings</button>
          <button class="quick-nav-pill" data-filter="linkedlists">Linked Lists</button>
          <button class="quick-nav-pill" data-filter="searching">Searching & Sorting</button>
          <button class="quick-nav-pill" data-filter="graphs">Graphs & Trees</button>
          <button class="quick-nav-pill" data-filter="dp">DP & Greedy</button>
        </div>
      </section>

      <!-- Decision Tree Flowchart & Master Matrix -->
      <section id="decision-tree" class="decision-flow-card">
        <h2 class="decision-flow-title">🧭 How to Choose a Pattern in Technical Interviews</h2>
        <p class="decision-flow-subtitle">
          Follow this mental decision tree when given an unseen problem statement in a live technical interview:
        </p>

        <pre class="flowchart-ascii">${escapeHtml(PATTERNS_DECISION_MATRIX.flowchartAscii.trim())}</pre>

        <!-- Master 20-Pattern Comparison Matrix -->
        <div style="margin-top: 2.5rem;">
          <h3 style="font-size: 1.15rem; font-weight: 800; color: var(--text-primary); margin-bottom: 0.75rem;">
            📊 20-Pattern Master Summary Matrix
          </h3>
          <div class="dryrun-table-wrap">
            <table class="dryrun-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Pattern Name</th>
                  <th>Best Used For</th>
                  <th>Time Complexity</th>
                  <th>Space Complexity</th>
                </tr>
              </thead>
              <tbody>
                ${summaryRowsHtml}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- All 20 Detailed Pattern Sections -->
      ${patternSectionsHtml}

      <!-- Floating Back to Top Button -->
      <button id="backToTopBtn" class="back-to-top-btn" title="Back to Top" aria-label="Back to Top">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <polyline points="18 15 12 9 6 15"></polyline>
        </svg>
      </button>
    </main>
  </div>

  <script src="js/patterns.js"></script>
</body>
</html>
`;

  const outputPath = 'c:/Users/jadis/OneDrive/Desktop/placement-preparation/patterns.html';
  fs.writeFileSync(outputPath, fullHtml, 'utf8');
  console.log(`Successfully generated patterns.html (${(fullHtml.length / 1024).toFixed(2)} KB)!`);
}

buildHtml();

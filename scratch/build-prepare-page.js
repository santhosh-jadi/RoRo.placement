// ==========================================================================
// DSA Study Guide & Exam Prep Builder
// Assembles prepare.html from modular data files
// ==========================================================================

const fs = require('fs');
const path = require('path');

const { parts1to5 } = require('./parts-1-to-5.js');
const { parts6to11 } = require('./parts-6-to-11.js');
const { parts12to16 } = require('./parts-12-to-16.js');
const { parts17to21 } = require('./parts-17-to-21.js');
const { renderPart22 } = require('./part-22.js');
const { renderPlacementRoadmapOrder, renderMustKnowTheorySection } = require('./render-theory-and-order.js');

// GeeksforGeeks Pedagogical Enrichments
const { GFG_PARTS_1_TO_11 } = require('./gfg-enrichments-1-11.js');
const { GFG_PARTS_12_TO_21 } = require('./gfg-enrichments-12-21.js');
const gfgEnrichments = { ...GFG_PARTS_1_TO_11, ...GFG_PARTS_12_TO_21 };

const targetPath = path.join(__dirname, '..', 'prepare.html');

console.log('Building prepare.html...');

const allParts = [
  ...parts1to5,
  ...parts6to11,
  ...parts12to16,
  ...parts17to21
];

// Merge GFG enrichments into all parts
for (const part of allParts) {
  if (gfgEnrichments[part.id]) {
    Object.assign(part, gfgEnrichments[part.id]);
  }
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function renderModule(config) {
  return `
      <!-- PART ${config.partNumber}: ${config.title} -->
      <section class="dsa-part-section" id="${config.id}">
        <div class="part-header">
          <h2>
            <span class="part-pill-number">PART ${config.partNumber}</span>
            <span>${config.title}</span>
          </h2>
          <span class="badge ${config.badgeClass || 'badge-info'}">${config.badgeText || 'Core Topic'}</span>
        </div>

        <div class="topic-module-card">
          <div class="topic-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
            1. Conceptual Framework & Need
          </div>
          <div class="topic-prose">
            <strong>Definition:</strong> ${config.definition}
          </div>
          <div class="topic-prose">
            <strong>Why We Need It:</strong> ${config.whyNeeded}
          </div>
          <div class="topic-prose">
            <strong>Core Terminology:</strong> ${config.terminology}
          </div>

          ${config.gfgAnalogy ? `
          <div class="concept-analogy-box">
            <div class="concept-analogy-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>
              Everyday Intuition & Real-World Analogy
            </div>
            <p class="concept-analogy-text">${config.gfgAnalogy}</p>
          </div>` : ''}

          <div class="topic-section-subhead">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
            2. Structural ASCII Architecture
          </div>
          <div class="ascii-diagram-box">
            <div class="ascii-diagram-title">${config.asciiTitle || 'Physical Memory & Pointer Representation'}</div>
            <pre class="ascii-art">${config.asciiArt}</pre>
          </div>

          ${config.operations ? `
          <div class="topic-section-subhead">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
            3. Core Operations: Before vs. After Visual Transitions
          </div>
          <div class="operation-vis-grid">
            <div class="op-vis-card before">
              <div class="op-vis-label">BEFORE OPERATION</div>
              <pre class="ascii-art" style="font-size: 0.82rem;">${config.operations.before}</pre>
              <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 0.5rem;">${config.operations.beforeDesc}</div>
            </div>
            <div class="op-vis-card after">
              <div class="op-vis-label">AFTER OPERATION</div>
              <pre class="ascii-art" style="font-size: 0.82rem; color: #34d399;">${config.operations.after}</pre>
              <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 0.5rem;">${config.operations.afterDesc}</div>
            </div>
          </div>` : ''}

          ${config.gfgSteps ? `
          <div class="topic-section-subhead">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 11 12 14 22 4"></polyline><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg>
            Step-by-Step Algorithmic Procedure
          </div>
          <div class="concept-steps-container">
            ${config.gfgSteps.map((step, idx) => `
              <div class="concept-step-item">
                <span class="concept-step-badge">STEP ${idx + 1}</span>
                <div><strong style="color: var(--text-primary);">${step.title}:</strong> ${step.desc}</div>
              </div>
            `).join('')}
          </div>` : ''}

          <div class="topic-section-subhead">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
            4. Algorithm Pseudocode & Clean Java Implementation
          </div>
          <div class="topic-prose">
            <strong>Pseudocode:</strong><br>
            <code style="background: var(--bg-tertiary); padding: 0.35rem 0.6rem; border-radius: 4px; display: inline-block; margin: 0.35rem 0; font-family: var(--font-mono); font-size: 0.86rem; color: #fbbf24;">${config.pseudocode}</code>
          </div>

          <div class="prepare-code-box">
            <div class="prepare-code-header">
              <span class="prepare-code-lang">Java (LeetCode Style Standard)</span>
              <button class="code-copy-btn">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                Copy Code
              </button>
            </div>
            <pre class="prepare-code-content"><code>${escapeHtml(config.javaCode)}</code></pre>
          </div>

          ${config.dryRun ? `
          <div class="topic-section-subhead">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
            5. Step-by-Step Dry Run Execution Table
          </div>
          <div class="dry-run-table-container">
            <table class="dry-run-table">
              <thead>
                <tr>
                  ${config.dryRun.headers.map(h => `<th>${h}</th>`).join('')}
                </tr>
              </thead>
              <tbody>
                ${config.dryRun.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}
              </tbody>
            </table>
          </div>` : ''}

          <div class="topic-section-subhead">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
            6. Big-O Complexity Profile
          </div>
          <div class="complexity-box-row">
            <div class="complexity-mini-card">
              <div class="complexity-mini-label">Best Time</div>
              <div class="complexity-mini-val">${config.complexities.best}</div>
            </div>
            <div class="complexity-mini-card">
              <div class="complexity-mini-label">Average Time</div>
              <div class="complexity-mini-val">${config.complexities.avg}</div>
            </div>
            <div class="complexity-mini-card">
              <div class="complexity-mini-label">Worst Time</div>
              <div class="complexity-mini-val">${config.complexities.worst}</div>
            </div>
            <div class="complexity-mini-card">
              <div class="complexity-mini-label">Auxiliary Space</div>
              <div class="complexity-mini-val">${config.complexities.space}</div>
            </div>
          </div>

          ${config.gfgMustDo ? `
          <div class="topic-section-subhead">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
            Must-Do Placement Practice Problems
          </div>
          <div class="concept-must-do-box">
            <div class="concept-must-do-header">
              <div class="concept-must-do-title">
                ⭐ High-Frequency Company Interview Set
              </div>
              <span style="font-size: 0.78rem; color: var(--text-muted);">Curated SDE Placement Sheet</span>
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
                ${config.gfgMustDo.map(prob => `
                  <tr>
                    <td style="font-weight: 600; color: var(--text-primary);">${prob.title}</td>
                    <td><span class="badge badge-${prob.diff.toLowerCase()}">${prob.diff}</span></td>
                    <td>${prob.companies.map(c => `<span class="company-badge company-${c.toLowerCase()}">${c}</span>`).join('')}</td>
                    <td style="font-size: 0.83rem; color: var(--text-secondary);">${prob.trick}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>` : ''}

          <div class="mistakes-card">
            <div class="mistakes-title">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
              Edge Cases & Common Java Pitfalls to Avoid
            </div>
            ${config.pitfalls.map(p => `<div class="mistake-item">• ${p}</div>`).join('')}
          </div>

          <div class="topic-section-subhead">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
            7. University Exam Questions (2M / 5M / 10M)
          </div>
          <div class="accordion-box">
            <button class="accordion-trigger">
              <span><strong>[2 MARKS]</strong> ${config.exam.twoMark.q}</span>
              <svg class="accordion-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </button>
            <div class="accordion-content">${config.exam.twoMark.a}</div>
          </div>
          <div class="accordion-box">
            <button class="accordion-trigger">
              <span><strong>[5 MARKS]</strong> ${config.exam.fiveMark.q}</span>
              <svg class="accordion-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </button>
            <div class="accordion-content">${config.exam.fiveMark.a}</div>
          </div>
          <div class="accordion-box">
            <button class="accordion-trigger">
              <span><strong>[10 MARKS]</strong> ${config.exam.tenMark.q}</span>
              <svg class="accordion-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </button>
            <div class="accordion-content">${config.exam.tenMark.a}</div>
          </div>

          <div class="topic-section-subhead">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
            8. Technical Interview Questions & Follow-ups
          </div>
          <div class="accordion-box">
            <button class="accordion-trigger">
              <span><strong>Q:</strong> ${config.interview.q1}</span>
              <svg class="accordion-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </button>
            <div class="accordion-content">${config.interview.a1}</div>
          </div>
          <div class="accordion-box">
            <button class="accordion-trigger">
              <span><strong>Q (Follow-up):</strong> ${config.interview.q2}</span>
              <svg class="accordion-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </button>
            <div class="accordion-content">${config.interview.a2}</div>
          </div>

          <div class="revision-card">
            <div class="revision-title">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"></path></svg>
              1-Minute Rapid Revision Sheet
            </div>
            <ul class="revision-list">
              ${config.revision.map(r => `<li>${r}</li>`).join('')}
            </ul>
          </div>

        </div>
      </section>
  `;
}

// Assemble full HTML document
const html = `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Complete DSA Study Guide & Placement Exam Preparation | B.Tech CSE & FAANG Ready</title>
  <meta name="description" content="Master Data Structures and Algorithms with visual ASCII architectures, step-by-step dry runs, Java implementations, university exam solutions (2M/5M/10M), and top interview patterns.">
  <link rel="stylesheet" href="css/styles.css">
  <link rel="stylesheet" href="css/prepare.css">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet">
</head>
<body>

  <!-- Site Navigation Header -->
  <header class="site-header">
    <div class="container nav-wrap">
      <div style="display: flex; align-items: center; gap: 1rem;">
        <button id="mobileTocToggle" class="btn btn-icon" title="Toggle Table of Contents" aria-label="Toggle Table of Contents">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
        <a href="index.html" class="brand">
          <div class="brand-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="16 18 22 12 16 6"></polyline>
              <polyline points="8 6 2 12 8 18"></polyline>
            </svg>
          </div>
          <div class="brand-text-wrap">
            <div class="brand-title">
              <span>DSA Placement Mastery</span>
              <span class="brand-pro-badge">Study Guide</span>
            </div>
            <div class="brand-subtitle">Exam & Interview Companion</div>
          </div>
        </a>
      </div>

      <div class="nav-actions">
        <a href="index.html" class="btn btn-primary nav-btn" style="text-decoration: none;">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="16 18 22 12 16 6"></polyline>
            <polyline points="8 6 2 12 8 18"></polyline>
          </svg>
          <span>Practice 140 Questions</span>
        </a>

        <button id="themeToggleBtn" class="btn btn-icon" title="Toggle Theme" aria-label="Toggle Theme">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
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

  <!-- Main Container with Sticky TOC & Content -->
  <div class="prepare-page-layout">

    <!-- Sticky Sidebar Table of Contents -->
    <aside class="prepare-sidebar">
      <div class="sidebar-search-box">
        <svg class="sidebar-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <input type="text" id="sidebarSearchInput" class="sidebar-search-input" placeholder="Search 26 DSA topics..." autocomplete="off">
      </div>

      <nav class="sidebar-toc">
        <div class="sidebar-group">
          <div class="sidebar-group-title">Roadmap & Strategy</div>
          <a href="#roadmap" class="sidebar-link active"><span>Master Visual Roadmap</span><span class="part-badge">Tree</span></a>
          <a href="#best-order-placement" class="sidebar-link" style="color: #facc15;"><span>Best Order Strategy</span><span class="part-badge" style="background:#eab308; color:#000;">★</span></a>
          <a href="#part-1" class="sidebar-link"><span>Part 1: Programming Funda</span><span class="part-badge">P1</span></a>
          <a href="#part-2" class="sidebar-link"><span>Part 2: Complexity Analysis</span><span class="part-badge">P2</span></a>
        </div>

        <div class="sidebar-group">
          <div class="sidebar-group-title">Linear Data Structures</div>
          <a href="#part-3" class="sidebar-link"><span>Part 3: Arrays & Sliding Win</span><span class="part-badge">P3</span></a>
          <a href="#part-4" class="sidebar-link"><span>Part 4: Strings & KMP</span><span class="part-badge">P4</span></a>
          <a href="#part-5" class="sidebar-link"><span>Part 5: Linked Lists</span><span class="part-badge">P5</span></a>
          <a href="#part-6" class="sidebar-link"><span>Part 6: Stacks & Monotonic</span><span class="part-badge">P6</span></a>
          <a href="#part-7" class="sidebar-link"><span>Part 7: Queues & Deque</span><span class="part-badge">P7</span></a>
        </div>

        <div class="sidebar-group">
          <div class="sidebar-group-title">Searching, Sorting & Recursion</div>
          <a href="#part-8" class="sidebar-link"><span>Part 8: Recursion & Backtrack</span><span class="part-badge">P8</span></a>
          <a href="#part-9" class="sidebar-link"><span>Part 9: Searching Techniques</span><span class="part-badge">P9</span></a>
          <a href="#part-10" class="sidebar-link"><span>Part 10: Sorting Algorithms</span><span class="part-badge">P10</span></a>
          <a href="#part-11" class="sidebar-link"><span>Part 11: Hashing & Collisions</span><span class="part-badge">P11</span></a>
        </div>

        <div class="sidebar-group">
          <div class="sidebar-group-title">Trees & Hierarchical</div>
          <a href="#part-12" class="sidebar-link"><span>Part 12: Binary Trees</span><span class="part-badge">P12</span></a>
          <a href="#part-13" class="sidebar-link"><span>Part 13: Binary Search Trees</span><span class="part-badge">P13</span></a>
          <a href="#part-14" class="sidebar-link"><span>Part 14: AVL Trees</span><span class="part-badge">P14</span></a>
          <a href="#part-15" class="sidebar-link"><span>Part 15: Heaps & Priority Q</span><span class="part-badge">P15</span></a>
          <a href="#part-16" class="sidebar-link"><span>Part 16: Tries & Prefix Tree</span><span class="part-badge">P16</span></a>
        </div>

        <div class="sidebar-group">
          <div class="sidebar-group-title">Graphs & Networks</div>
          <a href="#part-17" class="sidebar-link"><span>Part 17: Graphs, BFS & DFS</span><span class="part-badge">P17</span></a>
          <a href="#part-18" class="sidebar-link"><span>Part 18: Shortest Paths & MST</span><span class="part-badge">P18</span></a>
        </div>

        <div class="sidebar-group">
          <div class="sidebar-group-title">Optimization & Advanced</div>
          <a href="#part-19" class="sidebar-link"><span>Part 19: Dynamic Programming</span><span class="part-badge">P19</span></a>
          <a href="#part-20" class="sidebar-link"><span>Part 20: Greedy & Bit Tricks</span><span class="part-badge">P20</span></a>
          <a href="#part-21" class="sidebar-link"><span>Part 21: DSU & Advanced Struct</span><span class="part-badge">P21</span></a>
        </div>

        <div class="sidebar-group">
          <div class="sidebar-group-title">Revision & Strategy</div>
          <a href="#part-22" class="sidebar-link"><span>Part 22: Decision Trees & Patterns</span><span class="part-badge">P22</span></a>
          <a href="#part-23-must-know-theory" class="sidebar-link" style="color:#facc15;"><span>Part 23: 15 Must-Know Theory</span><span class="part-badge" style="background:#eab308; color:#000;">P23</span></a>
        </div>
      </nav>
    </aside>

    <!-- Main Content Area -->
    <main class="prepare-content">

      <!-- Hero Header -->
      <section class="doc-hero-banner" id="roadmap">
        <div class="doc-tag-row">
          <span class="badge badge-success">Academic & Placement Guide</span>
          <span class="badge badge-info">26 DSA Topics</span>
          <span class="badge badge-warning">Java LeetCode Style</span>
          <span class="badge badge-purple">Exam Ready (2M/5M/10M)</span>
        </div>
        <h1 class="doc-title">Master Data Structures & Algorithms</h1>
        <p class="doc-lead">
          A definitive, visually grounded study guide created by an expert DSA professor and competitive programming mentor.
          Includes visual ASCII architectures, operation transitions (Before & After), LeetCode-grade clean Java implementations,
          step-by-step dry run state tables, university exam patterns, and interview trade-offs.
        </p>

        <!-- Master 26-Topic Visual Flow Tree -->
        <div class="ascii-diagram-box">
          <div class="ascii-diagram-title">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
            26-TOPIC COMPLETE DSA ROADMAP ARCHITECTURE & LEARNING PROGRESSION
          </div>
          <pre class="ascii-art">
[1. Programming Fundamentals] ──> [2. Complexity Analysis: Big-O, Omega, Theta]
           │
           ▼
[Linear Data Structures]
  ├── [3. Arrays & Prefix Sums] ──> [4. Strings, Anagrams & KMP]
  ├── [5. Singly/Doubly/Circular Linked Lists]
  ├── [6. Stacks & Monotonic Applications] ──> [7. Queues, Deque & Sliding Window]
           │
           ▼
[Core Algorithmic Paradigms]
  ├── [8. Recursion & Backtracking (Subsets, Permutations, N-Queens)]
  ├── [9. Searching: Linear, Binary Search & BS on Answer]
  ├── [10. Sorting: O(N log N) Merge/Quick/Heap vs O(N) Counting]
  └── [11. Hashing: Hash Tables, Collisions & Open Addressing]
           │
           ▼
[Non-Linear & Hierarchical Data Structures]
  ├── [12. Trees & Traversals: In/Pre/Post/Level, LCA & Diameter]
  ├── [13. Binary Search Trees (BST): BST Property, Deletion Cases]
  ├── [14. AVL Trees: Self-Balancing & Rotations (LL, RR, LR, RL)]
  ├── [15. Heaps & Priority Queues: Min/Max Heapify & Top-K]
  └── [16. Tries: Prefix Retrieval, Bitwise Tries & Autocomplete]
           │
           ▼
[Graphs, Shortest Paths & Networks]
  ├── [17. Graph Representations: Matrix vs Adjacency List, BFS, DFS, Topo-Sort]
  └── [18. Shortest Path & MST: Dijkstra, Bellman-Ford, Floyd-Warshall, Kruskal, Prim]
           │
           ▼
[Optimization, Bitwise & Advanced]
  ├── [19. Dynamic Programming: 1D, 2D, Knapsack, LCS, LIS, Interval DP]
  ├── [20. Greedy Algorithms (Intervals, Huffman) & Bit Manipulation Tricks]
  ├── [21. Disjoint Set Union (DSU) & Advanced: Segment Trees, Fenwick Trees]
  └── [22. Algorithm Decision Trees, 34 Problem Patterns & 1-Min Cheat Sheet]
          </pre>
        </div>
      </section>

      <!-- Best Order Placement Roadmap -->
      ${renderPlacementRoadmapOrder()}

      <!-- Render Parts 1 to 21 -->
      ${allParts.map(p => renderModule(p)).join('\n')}

      <!-- Render Part 22 -->
      ${renderPart22()}

      <!-- Render Part 23 (15 Must-Know Placement Theory Questions) -->
      ${renderMustKnowTheorySection()}

      <!-- Floating Back to Top Button -->
      <button id="backToTopBtn" class="back-to-top-btn" title="Back to Top" aria-label="Back to Top">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <polyline points="18 15 12 9 6 15"></polyline>
        </svg>
      </button>

    </main>
  </div>

  <script src="js/prepare.js"></script>
</body>
</html>
`;

fs.writeFileSync(targetPath, html, 'utf8');
console.log('Successfully generated prepare.html!');
console.log('File size:', (fs.statSync(targetPath).size / 1024).toFixed(2), 'KB');

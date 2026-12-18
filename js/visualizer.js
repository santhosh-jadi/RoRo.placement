// ==========================================================================
// RoRo Placement - 3-Panel Interactive Algorithm Visualization Workspace
// Integrates modular VisEngineCore + VisAdvancedTracers with UI rendering.
// ==========================================================================

class AlgorithmVisualizer {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.currentProblem = null;
    this.trace = null;
    this.customInput = '';
    this.activeMobileTab = 'center';
    this.keyboardBound = false;

    const core = window.VisEngineCore;
    this.playback = core
      ? new core.VisPlaybackController(
          (idx) => this.renderStep(idx),
          (playing) => this.updatePlayButton(playing)
        )
      : null;
  }

  loadProblem(problem, customInput = '') {
    this.stopPlayback();
    this.currentProblem = problem;
    this.customInput = customInput || '';
    this.activeMobileTab = 'center';

    if (!this.container) return;
    if (!problem || !window.VisAdvancedTracers) {
      this.renderFallback('Visualization engine is unavailable.');
      return;
    }

    const result = window.VisAdvancedTracers.resolveTrace(problem, this.customInput);
    if (result.unsupported) {
      this.trace = null;
      this.renderFallback(result.message);
      return;
    }
    if (result.error) {
      this.showInputError(result.error);
      return;
    }

    this.trace = result;
    this.renderWorkspace();
    if (this.playback) {
      this.playback.setTotalSteps(this.trace.steps.length);
    }
    this.bindKeyboardOnce();
  }

  stopPlayback() {
    if (this.playback) this.playback.stop();
  }

  updatePlayButton(isPlaying) {
    const btn = document.getElementById('visPlayBtn');
    if (!btn) return;
    btn.innerHTML = isPlaying ? '⏸ Pause' : '▶ Play';
    btn.classList.toggle('btn-pause', isPlaying);
  }

  showInputError(msg) {
    const box = document.getElementById('visInputError');
    if (box) {
      box.textContent = msg;
      box.style.display = 'block';
    } else {
      this.renderFallback(msg);
    }
  }

  renderFallback(message) {
    if (!this.container) return;
    this.container.innerHTML = `
      <div class="visualizer-placeholder" style="padding:2.5rem 1.5rem; text-align:center;">
        <div style="font-size:2.5rem; margin-bottom:0.75rem;">🧭</div>
        <h3 style="margin-bottom:0.5rem;">Visualizer Unavailable</h3>
        <p style="color:var(--text-secondary); max-width:520px; margin:0 auto;">${this.esc(message)}</p>
      </div>
    `;
  }

  renderWorkspace() {
    if (!this.container || !this.trace || !this.currentProblem) return;
    const p = this.currentProblem;
    const t = this.trace;
    const ex0 = (p.examples && p.examples[0]) || { input: t.defaultInput, output: 'See step trace' };
    const examples = t.examples || [];
    const total = t.steps.length;

    this.container.innerHTML = `
      <div class="vis-workspace">
        <div class="vis-mobile-tabs" role="tablist">
          <button class="vis-mobile-tab-btn" data-vis-tab="left" type="button">Problem</button>
          <button class="vis-mobile-tab-btn active" data-vis-tab="center" type="button">Visualizer</button>
          <button class="vis-mobile-tab-btn" data-vis-tab="right" type="button">Insights</button>
        </div>

        <div class="vis-three-panels">
          <!-- LEFT PANEL: Problem Information & Custom Inputs -->
          <section class="vis-panel" data-vis-panel="left">
            <div class="vis-panel-title">
              <span>Problem Information</span>
              <span class="badge badge-${(p.difficulty || 'Medium').toLowerCase()}">${this.esc(p.difficulty)}</span>
            </div>

            <div class="vis-prob-heading">#${p.order}. ${this.esc(p.title)}</div>

            <div class="vis-meta-badges">
              <span class="vis-pattern-pill">${this.esc(t.pattern)}</span>
            </div>

            <div class="vis-info-box">
              <div class="vis-info-label">Description</div>
              <div>${this.esc(p.description)}</div>
            </div>

            <div class="vis-info-box">
              <div class="vis-info-label">Example Input & Expected Output</div>
              <div><strong>In:</strong> <code>${this.esc(ex0.input)}</code></div>
              <div style="margin-top:0.2rem; color:#34d399;"><strong>Out:</strong> <code>${this.esc(ex0.output)}</code></div>
            </div>

            <div class="vis-info-box">
              <div class="vis-info-label">Constraints & Input Editor</div>
              <div style="font-size:0.74rem; color:#94a3b8; margin-bottom:0.4rem;">${this.esc(t.inputHint || 'Edit input below')}</div>
              ${examples.length > 0 ? `
                <div class="vis-examples-pills" style="margin-bottom:0.5rem;">
                  ${examples.map((ex, idx) => `
                    <button type="button" class="vis-ex-btn ${(!this.customInput && idx === 0) || this.customInput === ex.input ? 'active' : ''}" data-ex-input="${this.esc(ex.input)}">${this.esc(ex.label)}</button>
                  `).join('')}
                </div>
              ` : ''}
              <input id="visCustomInputField" class="vis-custom-input" type="text" value="${this.esc(this.customInput || t.defaultInput)}" placeholder="${this.esc(t.inputPlaceholder || '')}" aria-label="Custom visualizer input" />
              <div id="visInputError" class="vis-input-error" style="display:none; margin-top:0.4rem;"></div>
              <div class="vis-input-actions" style="margin-top:0.5rem;">
                <button id="visApplyInputBtn" type="button" class="vis-mini-btn primary">Run Input</button>
                ${t.randomGenerator ? '<button id="visRandomInputBtn" type="button" class="vis-mini-btn">🎲 Random</button>' : ''}
                <button id="visResetExampleBtn" type="button" class="vis-mini-btn">↺ Reset</button>
              </div>
            </div>
          </section>

          <!-- CENTER PANEL: Playback, Live Visualization Canvas, Code Sync -->
          <section class="vis-panel vis-center-panel mobile-active" data-vis-panel="center">
            <div class="vis-panel-title">
              <span>Live Algorithm Visualization</span>
              <span id="visStepCounter" class="vis-step-badge">Step 1 / ${total}</span>
            </div>

            <div class="vis-playback-bar">
              <div class="vis-playback-row">
                <div class="vis-btn-group">
                  <button id="visResetBtn" class="vis-ctrl-btn" type="button" title="Reset (Home)">⏮ Reset</button>
                  <button id="visPrevBtn" class="vis-ctrl-btn" type="button" title="Step Backward (←)">◀ Back</button>
                  <button id="visPlayBtn" class="vis-ctrl-btn vis-btn-primary" type="button" title="Play / Pause (Space)">▶ Play</button>
                  <button id="visNextBtn" class="vis-ctrl-btn" type="button" title="Step Forward (→)">Next ▶</button>
                </div>
                <div class="vis-speed-picker">
                  <label for="visSpeedSelect" style="font-size:0.75rem; color:#94a3b8;">Speed:</label>
                  <select id="visSpeedSelect" class="vis-select">
                    <option value="0.5">0.5x</option>
                    <option value="1" selected>1x</option>
                    <option value="1.5">1.5x</option>
                    <option value="2">2x</option>
                  </select>
                </div>
              </div>
              <div class="vis-slider-row">
                <span style="font-size:0.72rem; color:#64748b;">Progress</span>
                <input id="visProgressSlider" class="vis-progress-slider" type="range" min="0" max="${Math.max(0, total - 1)}" value="0" aria-label="Visualization step slider" />
                <span id="visSliderLabel" style="font-family:var(--font-mono); font-size:0.74rem; color:#94a3b8;">1/${total}</span>
              </div>
            </div>

            <div id="visStageCanvas" class="vis-stage-canvas" aria-live="polite"></div>

            <div>
              <div class="vis-info-label" style="margin-bottom:0.35rem;">Code Execution Synchronization (Pseudocode Trace)</div>
              <div id="visCodeSyncBox" class="vis-code-sync-box">
                ${(t.pseudocode || []).map((line, i) => `
                  <div class="vis-code-line" data-line="${i + 1}">
                    <span class="vis-line-num">${i + 1}</span>
                    <span>${this.esc(line)}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          </section>

          <!-- RIGHT PANEL: Execution Insights -->
          <section class="vis-panel" data-vis-panel="right">
            <div class="vis-panel-title">
              <span>Execution Insights</span>
              <span id="visOpBadge" class="vis-op-badge">INIT</span>
            </div>

            <div class="vis-metrics-grid">
              <div class="vis-metric-chip"><span>Comparisons</span><strong id="visCmpCount">0</strong></div>
              <div class="vis-metric-chip"><span>Swaps</span><strong id="visSwapCount">0</strong></div>
              <div class="vis-metric-chip"><span>Rec Depth</span><strong id="visDepthCount">0</strong></div>
            </div>

            <div id="visVariablesBox" class="vis-info-box">
              <div class="vis-info-label">Variable Inspector</div>
              <div id="visVarsRow" class="vis-variables-row"></div>
            </div>

            <div id="visExplainBox" class="vis-explain-grid"></div>

            <div class="vis-info-box">
              <div class="vis-info-label">Complexity & Memory</div>
              <div><strong>Time:</strong> <code style="color:#34d399;">${this.esc(t.timeComplexity)}</code> &bull; <strong>Space:</strong> <code style="color:#38bdf8;">${this.esc(t.spaceComplexity)}</code></div>
              <div style="font-size:0.75rem; color:#94a3b8; margin-top:0.25rem;">${this.esc(t.spaceNote)}</div>
            </div>

            <div>
              <div class="vis-info-label">Step History (${total} Steps)</div>
              <div id="visHistoryList" class="vis-history-list">
                ${t.steps.map((s, idx) => `
                  <button type="button" class="vis-history-item" data-jump-step="${idx}">
                    <strong>#${s.stepNumber} [${this.esc(s.operation)}]</strong> ${this.esc(s.title)}
                  </button>
                `).join('')}
              </div>
            </div>
          </section>
        </div>
      </div>
    `;

    this.bindWorkspaceEvents();
  }

  bindWorkspaceEvents() {
    document.getElementById('visPlayBtn')?.addEventListener('click', () => this.playback?.togglePlay());
    document.getElementById('visNextBtn')?.addEventListener('click', () => this.playback?.stepForward());
    document.getElementById('visPrevBtn')?.addEventListener('click', () => this.playback?.stepBackward());
    document.getElementById('visResetBtn')?.addEventListener('click', () => this.playback?.reset());
    document.getElementById('visSpeedSelect')?.addEventListener('change', (e) => {
      this.playback?.setSpeed(parseFloat(e.target.value));
    });
    document.getElementById('visProgressSlider')?.addEventListener('input', (e) => {
      this.playback?.seek(parseInt(e.target.value, 10));
    });

    document.getElementById('visApplyInputBtn')?.addEventListener('click', () => {
      const val = document.getElementById('visCustomInputField')?.value || '';
      this.loadProblem(this.currentProblem, val);
    });
    document.getElementById('visResetExampleBtn')?.addEventListener('click', () => {
      this.loadProblem(this.currentProblem, '');
    });
    document.getElementById('visRandomInputBtn')?.addEventListener('click', () => {
      if (this.trace?.randomGenerator) {
        const rand = this.trace.randomGenerator();
        this.loadProblem(this.currentProblem, rand);
      }
    });

    this.container.querySelectorAll('[data-ex-input]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.loadProblem(this.currentProblem, btn.dataset.exInput);
      });
    });

    this.container.querySelectorAll('[data-jump-step]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.playback?.seek(parseInt(btn.dataset.jumpStep, 10));
      });
    });

    this.container.querySelectorAll('[data-vis-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.visTab;
        this.container.querySelectorAll('[data-vis-tab]').forEach(b => b.classList.toggle('active', b.dataset.visTab === target));
        this.container.querySelectorAll('[data-vis-panel]').forEach(p => p.classList.toggle('mobile-active', p.dataset.visPanel === target));
      });
    });
  }

  bindKeyboardOnce() {
    if (this.keyboardBound) return;
    this.keyboardBound = true;
    document.addEventListener('keydown', (e) => {
      const tab = document.getElementById('tabVisualizer');
      if (!tab || !tab.classList.contains('active')) return;
      const tag = document.activeElement?.tagName;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return;
      if (e.code === 'Space') {
        e.preventDefault();
        this.playback?.togglePlay();
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        this.playback?.stepForward();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        this.playback?.stepBackward();
      } else if (e.code === 'Home') {
        e.preventDefault();
        this.playback?.reset();
      }
    });
  }

  renderStep(idx) {
    if (!this.trace || !this.trace.steps.length) return;
    const step = this.trace.steps[idx];
    const total = this.trace.steps.length;

    const counter = document.getElementById('visStepCounter');
    if (counter) counter.textContent = `Step ${step.stepNumber} / ${total}`;

    const slider = document.getElementById('visProgressSlider');
    if (slider) slider.value = String(idx);
    const sliderLabel = document.getElementById('visSliderLabel');
    if (sliderLabel) sliderLabel.textContent = `${step.stepNumber}/${total}`;

    const opBadge = document.getElementById('visOpBadge');
    if (opBadge) opBadge.textContent = `Step ${step.stepNumber} • ${step.operation}`;

    const cmpEl = document.getElementById('visCmpCount');
    if (cmpEl) cmpEl.textContent = String(step.comparisonCount || 0);
    const swapEl = document.getElementById('visSwapCount');
    if (swapEl) swapEl.textContent = String(step.swapCount || 0);
    const depthEl = document.getElementById('visDepthCount');
    if (depthEl) depthEl.textContent = String(step.recursionDepth || 0);

    // Highlight active pseudocode line
    this.container?.querySelectorAll('.vis-code-line').forEach(el => {
      el.classList.toggle('active', parseInt(el.dataset.line, 10) === step.activeLine);
    });

    // Variables inspector
    const varsRow = document.getElementById('visVarsRow');
    if (varsRow) {
      const entries = Object.entries(step.variables || {});
      varsRow.innerHTML = entries.length
        ? entries.map(([k, v]) => `<div class="vis-var-badge"><strong>${this.esc(k)}:</strong> <code>${this.esc(String(v))}</code></div>`).join('')
        : '<span style="color:#64748b; font-size:0.78rem;">No active scalar variables</span>';
    }

    // 4-Part Beginner Explanations
    const explainBox = document.getElementById('visExplainBox');
    if (explainBox) {
      explainBox.innerHTML = `
        <div class="vis-explain-card"><strong>1. What is happening</strong>${this.esc(step.what)}</div>
        <div class="vis-explain-card" style="border-left-color:#38bdf8;"><strong>2. What is changing</strong>${this.esc(step.changing)}</div>
        <div class="vis-explain-card" style="border-left-color:#8b5cf6;"><strong>3. Why this operation</strong>${this.esc(step.why)}</div>
        <div class="vis-explain-card" style="border-left-color:#10b981;"><strong>4. What happens next</strong>${this.esc(step.next)}</div>
      `;
    }

    // History highlight
    this.container?.querySelectorAll('.vis-history-item').forEach(el => {
      const active = parseInt(el.dataset.jumpStep, 10) === idx;
      el.classList.toggle('active', active);
      if (active) el.scrollIntoView({ block: 'nearest' });
    });

    // Render Stage Canvas
    const canvas = document.getElementById('visStageCanvas');
    if (!canvas) return;
    switch (step.visualKind) {
      case 'linked-list': this.renderLinkedList(canvas, step); break;
      case 'stack-queue': this.renderStackQueue(canvas, step); break;
      case 'histogram': this.renderHistogram(canvas, step); break;
      case 'tree':
      case 'graph': this.renderSvgGraphOrTree(canvas, step); break;
      case 'dp-table': this.renderDpTable(canvas, step); break;
      case 'grid': this.renderGrid(canvas, step); break;
      case 'heap': this.renderHeap(canvas, step); break;
      case 'hashmap': this.renderHashMap(canvas, step); break;
      default: this.renderArray(canvas, step); break;
    }
  }

  renderArray(canvas, step) {
    canvas.innerHTML = `
      ${step.arrayState ? this.renderInlineArray(step) : ''}
      ${step.dpArray ? this.renderInlineDpRow(step) : ''}
    `;
  }

  renderInlineArray(step) {
    const items = step.arrayState || [];
    const ptrs = step.pointerPositions || {};
    const ptrMap = {};
    Object.entries(ptrs).forEach(([name, idx]) => {
      ptrMap[idx] = ptrMap[idx] || [];
      ptrMap[idx].push(name);
    });
    const win = step.windowRange;

    return `
      ${win ? `<div class="vis-window-meta"><span>Window: <code>[${win[0]}..${win[1]}]</code></span><span>Length: <strong>${Math.max(0, win[1] - win[0] + 1)}</strong></span></div>` : ''}
      <div class="vis-array-container">
        ${items.map((val, idx) => {
          const tags = ptrMap[idx] || [];
          let cls = '';
          if (step.matchedIndices.includes(idx)) cls = 'matched';
          else if (step.swappedIndices.includes(idx)) cls = 'swapped';
          else if (step.comparingIndices.includes(idx)) cls = 'comparing';
          else if (step.activeIndices.includes(idx)) cls = 'active-element';
          else if (win && idx >= win[0] && idx <= win[1]) cls = 'in-window';
          else if (win) cls = 'outside-window';

          return `
            <div class="vis-array-col">
              <div class="vis-pointer-marker top">
                ${tags.map(t => `<span class="pointer-tag ${t === 'L' ? 'left' : (t === 'R' || t === 'H' ? 'right' : t)}">${this.esc(t)}</span>`).join('')}
              </div>
              <div class="vis-array-box ${cls}">${this.esc(String(val))}</div>
              <div class="vis-index-marker">${idx}</div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  renderInlineDpRow(step) {
    const dp = step.dpArray || [];
    return `
      <div style="margin-top:0.65rem; width:100%;">
        <div class="vis-info-label" style="text-align:center;">DP State Array</div>
        <div class="vis-array-container" style="padding:0.25rem 0;">
          ${dp.map((val, idx) => {
            const isMatch = step.matchedIndices.includes(idx);
            const isAct = step.activeIndices.includes(idx);
            const cls = isMatch ? 'matched' : (isAct ? 'active-element' : '');
            return `<div class="vis-array-col"><div class="vis-array-box ${cls}" style="width:42px;height:38px;font-size:0.84rem;">${this.esc(String(val))}</div><div class="vis-index-marker">dp[${idx}]</div></div>`;
          }).join('')}
        </div>
      </div>
    `;
  }

  renderLinkedList(canvas, step) {
    const nodes = step.nodes || [];
    const ptrs = step.pointerPositions || {};
    const ptrMap = {};
    Object.entries(ptrs).forEach(([k, idx]) => {
      ptrMap[idx] = ptrMap[idx] || [];
      ptrMap[idx].push(k);
    });

    const revUntil = step.reversedUntil;
    canvas.innerHTML = `
      <div class="vis-linked-list-container">
        ${revUntil !== undefined && revUntil >= 0 ? '<div class="vis-arrow" style="color:#10b981; margin-right:0.2rem;">null ←</div>' : ''}
        ${nodes.map((val, idx) => {
          const tags = ptrMap[idx] || [];
          const isMatched = step.matchedIndices.includes(idx);
          const isActive = step.activeIndices.includes(idx);
          let edgeHtml = '';
          if (idx < nodes.length - 1) {
            if (revUntil !== undefined && idx < revUntil) {
              edgeHtml = '<div class="vis-arrow" style="color:#10b981;">←</div>';
            } else if (revUntil !== undefined && idx === revUntil) {
              edgeHtml = '<div class="vis-arrow" style="color:#f59e0b;">∥</div>';
            } else {
              edgeHtml = '<div class="vis-arrow">→</div>';
            }
          } else {
            edgeHtml = step.cycleTo >= 0
              ? `<div class="vis-arrow" style="color:#a855f7;">↺ #${step.cycleTo}</div>`
              : '<div class="vis-arrow" style="color:#64748b;">→ null</div>';
          }
          return `
            <div class="vis-node-group">
              <div class="vis-pointer-marker top">
                ${tags.map(t => `<span class="pointer-tag ${t === 'S' || t === 'prev' ? 'slow' : 'fast'}">${this.esc(t)}</span>`).join('')}
              </div>
              <div class="vis-ll-node ${isMatched ? 'collision' : ''}" style="${isActive && !isMatched ? 'border-color:#38bdf8;' : ''}">${this.esc(String(val))}</div>
              ${edgeHtml}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  renderStackQueue(canvas, step) {
    const stack = step.stack;
    const queue = step.queue;
    const arr = step.arrayState;
    canvas.innerHTML = `
      ${arr ? this.buildMiniArrayHtml(arr, step) : ''}
      <div class="vis-stack-stage" style="width:100%;">
        ${stack !== null ? `
          <div class="vis-stack-column">
            <div class="vis-stack-label">Stack (LIFO)</div>
            <div class="vis-stack-beaker">
              ${stack.length === 0 ? '<div class="vis-stack-empty">Empty</div>' : stack.slice().reverse().map((it, i) => `
                <div class="vis-stack-item ${i === 0 ? 'top-item' : ''}">${this.esc(String(it))}${i === 0 ? ' <span class="top-tag">← TOP</span>' : ''}</div>
              `).join('')}
            </div>
          </div>
        ` : ''}
        ${queue !== null ? `
          <div class="vis-queue-container">
            <span style="font-size:0.78rem; color:#94a3b8; align-self:center;">FIFO Queue:</span>
            <div class="vis-queue-box">
              ${queue.length === 0 ? '<span style="color:#64748b; font-size:0.8rem;">[Empty]</span>' : queue.map(q => `<span class="queue-item">${this.esc(String(q))}</span>`).join(' → ')}
            </div>
          </div>
        ` : ''}
        ${step.token !== undefined ? `
          <div class="vis-token-display">
            <span style="font-size:0.78rem; color:#94a3b8;">Active Element:</span>
            <div class="token-box">${this.esc(String(step.token))}</div>
          </div>
        ` : ''}
      </div>
    `;
  }

  buildMiniArrayHtml(items, step) {
    return `
      <div class="vis-array-container" style="padding:0.4rem 0;">
        ${items.map((v, idx) => {
          const cls = step.matchedIndices.includes(idx) ? 'matched'
            : (step.comparingIndices.includes(idx) ? 'comparing'
            : (step.activeIndices.includes(idx) ? 'active-element' : ''));
          return `<div class="vis-array-col"><div class="vis-array-box ${cls}" style="width:40px;height:40px;font-size:0.9rem;">${this.esc(String(v))}</div><div class="vis-index-marker">${idx}</div></div>`;
        }).join('')}
      </div>
    `;
  }

  renderHistogram(canvas, step) {
    const bars = step.bars || [];
    const maxH = Math.max(1, ...bars.map(b => b.value));
    canvas.innerHTML = `
      <div class="vis-histogram-wrap">
        ${bars.map((b, i) => {
          const px = Math.max(24, Math.round((b.value / maxH) * 145));
          const cls = b.active ? 'active' : (b.inStack ? 'in-stack' : '');
          return `
            <div class="vis-bar-col">
              <div class="vis-bar-rect ${cls}" style="height:${px}px;">${b.value}</div>
              <div class="vis-index-marker">${i}</div>
            </div>
          `;
        }).join('')}
      </div>
      <div style="margin-top:0.8rem; font-size:0.78rem; color:#94a3b8;">
        Stack Indices: <code>[${(step.stack || []).join(', ')}]</code>
      </div>
    `;
  }

  renderSvgGraphOrTree(canvas, step) {
    const nodes = step.nodes || [];
    const edges = step.edges || [];
    const byId = Object.fromEntries(nodes.map(n => [n.id, n]));
    const visitedSet = new Set(step.visitedNodes || []);
    const swappedSet = new Set(step.swappedIndices || []);
    const comparingSet = new Set(step.comparingIndices || []);
    const matchedSet = new Set(step.matchedIndices || []);

    const svgEdges = edges.map(e => {
      const a = byId[e.from], b = byId[e.to];
      if (!a || !b) return '';
      let x1 = a.x, y1 = a.y, x2 = b.x, y2 = b.y;
      if (e.directed) {
        const dx = b.x - a.x, dy = b.y - a.y;
        const len = Math.hypot(dx, dy) || 1;
        const pad = 23;
        x1 = Math.round(a.x + (dx / len) * 20);
        y1 = Math.round(a.y + (dy / len) * 20);
        x2 = Math.round(b.x - (dx / len) * pad);
        y2 = Math.round(b.y - (dy / len) * pad);
      }
      const mx = Math.round((a.x + b.x) / 2), my = Math.round((a.y + b.y) / 2) - 6;
      return `
        <line class="vis-svg-edge" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${e.directed ? 'marker-end="url(#visArrow)"' : ''} />
        ${e.weight !== undefined ? `<text x="${mx}" y="${my}" fill="#fbbf24" font-size="11" font-weight="700">${e.weight}</text>` : ''}
      `;
    }).join('');

    const svgNodes = nodes.map(n => {
      const isAct = n.id === step.activeNode;
      const isMatch = matchedSet.has(n.id);
      const isSwap = swappedSet.has(n.id);
      const isCmp = comparingSet.has(n.id);
      const isVis = visitedSet.has(n.id);
      let cls = '';
      if (isSwap) cls = 'swapped';
      else if (isCmp) cls = 'comparing';
      else if (isAct || isMatch) cls = 'active';
      else if (isVis) cls = 'visited';
      return `
        <g class="vis-svg-node ${cls}">
          <circle cx="${n.x}" cy="${n.y}" r="20" />
          <text x="${n.x}" y="${n.y}">${this.esc(n.label)}</text>
        </g>
      `;
    }).join('');

    canvas.innerHTML = `
      <svg class="vis-svg-stage" viewBox="0 0 580 245" role="img" aria-label="Tree or Graph visualization">
        <defs>
          <marker id="visArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,1 L8,4 L0,7 Z" fill="#94a3b8" />
          </marker>
        </defs>
        ${svgEdges}
        ${svgNodes}
      </svg>
      ${step.queue ? `<div style="font-size:0.78rem; color:#94a3b8; margin-top:0.35rem;">Queue: <code>[${step.queue.join(', ')}]</code></div>` : ''}
      ${step.callStack && step.callStack.length ? `<div style="font-size:0.78rem; color:#94a3b8; margin-top:0.35rem;">Call Stack: <code>${step.callStack.join(' → ')}</code></div>` : ''}
    `;
  }

  renderDpTable(canvas, step) {
    const table = step.dpTable || [];
    const rows = step.dpRowLabels || [];
    const cols = step.dpColLabels || [];
    const act = step.dpActiveCell;
    const deps = new Set((step.dpDeps || []).map(([r, c]) => `${r}:${c}`));

    canvas.innerHTML = `
      <table class="vis-dp-table">
        ${cols.length ? `<thead><tr><th></th>${cols.map(c => `<th>${this.esc(String(c))}</th>`).join('')}</tr></thead>` : ''}
        <tbody>
          ${table.map((row, r) => `
            <tr>
              ${rows[r] !== undefined ? `<th>${this.esc(String(rows[r]))}</th>` : ''}
              ${row.map((val, c) => {
                const isAct = act && act[0] === r && act[1] === c;
                const isDep = deps.has(`${r}:${c}`);
                return `<td class="vis-dp-cell ${isAct ? 'active' : (isDep ? 'dep' : '')}">${val}</td>`;
              }).join('')}
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  }

  renderGrid(canvas, step) {
    const grid = step.gridState || [];
    const act = step.gridActive;
    const hl = new Set((step.gridHighlight || []).map(([r, c]) => `${r}:${c}`));
    canvas.innerHTML = `
      <table class="vis-dp-table">
        <tbody>
          ${grid.map((row, r) => `
            <tr>
              ${row.map((cell, c) => {
                const isAct = act && act[0] === r && act[1] === c;
                const isHl = hl.has(`${r}:${c}`);
                const isQueen = cell === 'Q';
                const isLand = cell === '1' || cell === 1;
                const isVisitedLand = cell === 'V';
                const style = isQueen
                  ? 'color:#fbbf24;background:rgba(251,191,36,0.16);'
                  : (isVisitedLand || isHl
                    ? 'color:#34d399;background:rgba(16,185,129,0.22);border-color:#10b981;'
                    : (isLand ? 'color:#93c5fd;background:rgba(59,130,246,0.18);' : 'color:#475569;'));
                return `<td class="vis-dp-cell ${isAct ? 'active' : ''}" style="width:44px;height:44px;font-size:1.1rem;${isAct ? '' : style}">${isQueen ? '♛' : this.esc(String(cell))}</td>`;
              }).join('')}
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  }

  renderHeap(canvas, step) {
    const heap = step.heapArray || [];
    const { nodes, edges } = this.buildSimpleHeapPositions(heap);
    const activeNode = step.activeNode !== null ? step.activeNode
      : (step.activeIndices && step.activeIndices.length ? step.activeIndices[0] : null);
    const fakeStep = Object.assign({}, step, { nodes, edges, visitedNodes: [], activeNode });
    this.renderSvgGraphOrTree(canvas, fakeStep);
    const arrHtml = this.buildMiniArrayHtml(heap, step);
    canvas.insertAdjacentHTML('beforeend', `<div style="margin-top:0.5rem;"><div class="vis-info-label" style="text-align:center;">Backing Heap Array</div>${arrHtml}</div>`);
  }

  buildSimpleHeapPositions(heap) {
    const nodes = [], edges = [];
    for (let i = 0; i < heap.length; i++) {
      const lvl = Math.floor(Math.log2(i + 1));
      const start = (1 << lvl) - 1;
      const pos = i - start;
      const cnt = 1 << lvl;
      nodes.push({ id: i, label: String(heap[i]), x: Math.round(((pos + 0.5) / cnt) * 540 + 20), y: 40 + lvl * 58 });
      if (i > 0) edges.push({ from: Math.floor((i - 1) / 2), to: i });
    }
    return { nodes, edges };
  }

  renderHashMap(canvas, step) {
    const buckets = step.hashBuckets || [];
    canvas.innerHTML = `
      ${step.arrayState ? this.buildMiniArrayHtml(step.arrayState, step) : ''}
      <div class="vis-hash-grid" style="margin-top:0.8rem;">
        ${buckets.map((chain, idx) => `
          <div class="vis-hash-row ${idx === step.activeBucket ? 'active' : ''}">
            <div class="vis-hash-idx">Bucket [${idx}]</div>
            <div class="vis-hash-chain">
              ${chain.length === 0 ? '<span style="color:#475569; font-size:0.75rem;">empty</span>' : chain.map(entry => `<span class="vis-hash-node">${this.esc(entry)}</span>`).join(' → ')}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  esc(s) {
    if (s === null || s === undefined) return '';
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
}

window.AlgorithmVisualizer = AlgorithmVisualizer;

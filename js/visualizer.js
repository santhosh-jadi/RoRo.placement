// ==========================================================================
// Interactive Algorithm Visualizer Engine
// Provides live step-by-step visual animations for DSA problems:
// - Two Pointers
// - Sliding Window
// - Stack / Parentheses / Monotonic
// - Fast & Slow Pointers (Linked List)
// - Kadane's Algorithm
// - Binary Tree Level-Order / BFS
// - Heap / Top-K
// ==========================================================================

class AlgorithmVisualizer {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.currentProblem = null;
    this.currentStepIndex = 0;
    this.isPlaying = false;
    this.playInterval = null;
    this.speed = 1000; // ms per step
  }

  loadProblem(problem) {
    this.stopPlayback();
    this.currentProblem = problem;
    this.currentStepIndex = 0;
    this.render();
  }

  stopPlayback() {
    this.isPlaying = false;
    if (this.playInterval) {
      clearInterval(this.playInterval);
      this.playInterval = null;
    }
    const playBtn = document.getElementById('visPlayBtn');
    if (playBtn) {
      playBtn.innerHTML = '▶ Play';
      playBtn.classList.remove('btn-pause');
    }
  }

  togglePlay() {
    if (this.isPlaying) {
      this.stopPlayback();
    } else {
      this.startPlayback();
    }
  }

  startPlayback() {
    if (!this.currentProblem || !this.currentProblem.visualSteps || this.currentProblem.visualSteps.length === 0) return;
    
    // If at the end, restart
    if (this.currentStepIndex >= this.currentProblem.visualSteps.length - 1) {
      this.currentStepIndex = 0;
    }

    this.isPlaying = true;
    const playBtn = document.getElementById('visPlayBtn');
    if (playBtn) {
      playBtn.innerHTML = '⏸ Pause';
      playBtn.classList.add('btn-pause');
    }

    this.playInterval = setInterval(() => {
      if (this.currentStepIndex < this.currentProblem.visualSteps.length - 1) {
        this.currentStepIndex++;
        this.renderStep();
      } else {
        this.stopPlayback();
      }
    }, this.speed);
  }

  stepForward() {
    this.stopPlayback();
    if (this.currentProblem && this.currentStepIndex < this.currentProblem.visualSteps.length - 1) {
      this.currentStepIndex++;
      this.renderStep();
    }
  }

  stepBack() {
    this.stopPlayback();
    if (this.currentStepIndex > 0) {
      this.currentStepIndex--;
      this.renderStep();
    }
  }

  reset() {
    this.stopPlayback();
    this.currentStepIndex = 0;
    this.renderStep();
  }

  setSpeed(multiplier) {
    this.speed = 1000 / multiplier;
    if (this.isPlaying) {
      this.stopPlayback();
      this.startPlayback();
    }
  }

  render() {
    if (!this.container) return;

    if (!this.currentProblem || !this.currentProblem.visualSteps || this.currentProblem.visualSteps.length === 0) {
      this.container.innerHTML = `
        <div class="visualizer-placeholder">
          <div style="font-size: 2.5rem; margin-bottom: 0.75rem;">📊</div>
          <h3>Conceptual Visualizer</h3>
          <p style="color: var(--text-secondary); max-width: 500px; margin: 0 auto 1rem;">
            Step-by-step interactive visualizer for <strong>${this.currentProblem ? this.currentProblem.title : 'this problem'}</strong>.
            Check the <strong>Video Walkthrough</strong> tab for full animated video explanations.
          </p>
        </div>
      `;
      return;
    }

    const totalSteps = this.currentProblem.visualSteps.length;

    this.container.innerHTML = `
      <div class="visualizer-wrapper">
        <!-- Visualizer Top Control Bar -->
        <div class="visualizer-controls">
          <div class="vis-btn-group">
            <button id="visResetBtn" class="vis-ctrl-btn" title="Reset to start">⏮ Reset</button>
            <button id="visPrevBtn" class="vis-ctrl-btn" title="Previous Step">◀ Step</button>
            <button id="visPlayBtn" class="vis-ctrl-btn vis-btn-primary" title="Play / Pause">▶ Play</button>
            <button id="visNextBtn" class="vis-ctrl-btn" title="Next Step">Step ▶</button>
          </div>

          <div class="vis-meta-group">
            <span id="visStepCounter" class="vis-step-badge">Step 1 of ${totalSteps}</span>
            <div class="vis-speed-picker">
              <label style="font-size: 0.75rem; color: var(--text-muted);">Speed:</label>
              <select id="visSpeedSelect" class="vis-select">
                <option value="0.5">0.5x</option>
                <option value="1" selected>1x</option>
                <option value="2">2x</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Animation Canvas / Display Stage -->
        <div id="visCanvas" class="visualizer-canvas">
          <!-- Rendered by renderStep -->
        </div>

        <!-- Step Explanation / Commentary Card -->
        <div id="visCommentary" class="visualizer-commentary">
          <!-- Rendered by renderStep -->
        </div>
      </div>
    `;

    // Bind Controls
    document.getElementById('visPlayBtn').addEventListener('click', () => this.togglePlay());
    document.getElementById('visPrevBtn').addEventListener('click', () => this.stepBack());
    document.getElementById('visNextBtn').addEventListener('click', () => this.stepForward());
    document.getElementById('visResetBtn').addEventListener('click', () => this.reset());
    document.getElementById('visSpeedSelect').addEventListener('change', (e) => {
      this.setSpeed(parseFloat(e.target.value));
    });

    this.renderStep();
  }

  renderStep() {
    const steps = this.currentProblem.visualSteps;
    if (!steps || steps.length === 0) return;

    const step = steps[this.currentStepIndex];
    const totalSteps = steps.length;

    // Update Counter
    const counter = document.getElementById('visStepCounter');
    if (counter) counter.textContent = `Step ${this.currentStepIndex + 1} of ${totalSteps}`;

    // Update Commentary
    const commentary = document.getElementById('visCommentary');
    if (commentary) {
      commentary.innerHTML = `
        <div class="vis-commentary-title">
          <span class="vis-commentary-step-tag">Step ${this.currentStepIndex + 1}</span>
          <span>${step.title || 'State Transition'}</span>
        </div>
        <p class="vis-commentary-desc">${step.desc || ''}</p>
        ${step.variables ? `
          <div class="vis-variables-row">
            ${Object.entries(step.variables).map(([k, v]) => `
              <div class="vis-var-badge"><strong>${k}:</strong> <code>${v}</code></div>
            `).join('')}
          </div>
        ` : ''}
      `;
    }

    // Render Canvas based on visualization type
    const canvas = document.getElementById('visCanvas');
    if (!canvas) return;

    const type = this.currentProblem.visualizationType || 'two-pointer';

    switch (type) {
      case 'two-pointer':
        this.renderTwoPointerCanvas(canvas, step);
        break;
      case 'sliding-window':
        this.renderSlidingWindowCanvas(canvas, step);
        break;
      case 'stack':
        this.renderStackCanvas(canvas, step);
        break;
      case 'fast-slow':
        this.renderFastSlowCanvas(canvas, step);
        break;
      case 'kadane':
        this.renderKadaneCanvas(canvas, step);
        break;
      case 'tree-bfs':
        this.renderTreeBfsCanvas(canvas, step);
        break;
      default:
        this.renderGenericArrayCanvas(canvas, step);
        break;
    }
  }

  // --- Visualizer Renderers by Pattern ---

  renderTwoPointerCanvas(canvas, step) {
    const items = step.array || [];
    const leftIdx = step.left;
    const rightIdx = step.right;
    const matched = step.matched || [];

    canvas.innerHTML = `
      <div class="vis-array-container">
        ${items.map((val, idx) => {
          const isLeft = idx === leftIdx;
          const isRight = idx === rightIdx;
          const isMatch = matched.includes(idx);
          let statusClass = '';
          if (isMatch) statusClass = 'matched';
          else if (isLeft && isRight) statusClass = 'both-pointers';
          else if (isLeft) statusClass = 'left-pointer';
          else if (isRight) statusClass = 'right-pointer';

          return `
            <div class="vis-array-col">
              <div class="vis-pointer-marker top">
                ${isLeft ? '<span class="pointer-tag left">L</span>' : ''}
                ${isRight ? '<span class="pointer-tag right">R</span>' : ''}
              </div>
              <div class="vis-array-box ${statusClass}">
                ${val}
              </div>
              <div class="vis-index-marker">${idx}</div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  renderSlidingWindowCanvas(canvas, step) {
    const items = step.array || [];
    const leftIdx = step.left;
    const rightIdx = step.right;

    canvas.innerHTML = `
      <div class="vis-window-meta">
        <span>Current Window: <code>[${leftIdx}..${rightIdx}]</code></span>
        <span>Window Size: <strong>${Math.max(0, rightIdx - leftIdx + 1)}</strong></span>
        ${step.sum !== undefined ? `<span>Window Sum: <strong>${step.sum}</strong></span>` : ''}
      </div>
      <div class="vis-array-container">
        ${items.map((val, idx) => {
          const inWindow = idx >= leftIdx && idx <= rightIdx;
          const isLeft = idx === leftIdx;
          const isRight = idx === rightIdx;

          return `
            <div class="vis-array-col">
              <div class="vis-pointer-marker top">
                ${isLeft ? '<span class="pointer-tag left">L</span>' : ''}
                ${isRight ? '<span class="pointer-tag right">R</span>' : ''}
              </div>
              <div class="vis-array-box ${inWindow ? 'in-window' : 'outside-window'}">
                ${val}
              </div>
              <div class="vis-index-marker">${idx}</div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  renderStackCanvas(canvas, step) {
    const stackItems = step.stack || [];
    const currentToken = step.token;
    const action = step.action || '';

    canvas.innerHTML = `
      <div class="vis-stack-stage">
        <div class="vis-stack-column">
          <div class="vis-stack-label">Stack (LIFO)</div>
          <div class="vis-stack-beaker">
            ${stackItems.length === 0 
              ? '<div class="vis-stack-empty">Stack is Empty</div>' 
              : stackItems.slice().reverse().map((item, idx) => `
                <div class="vis-stack-item ${idx === 0 ? 'top-item' : ''}">
                  ${item} ${idx === 0 ? '<span class="top-tag">← TOP</span>' : ''}
                </div>
              `).join('')}
          </div>
        </div>

        <div class="vis-stack-info">
          <div class="vis-token-display">
            <span style="font-size: 0.8rem; color: var(--text-muted);">Current Token:</span>
            <div class="token-box">${currentToken !== undefined ? currentToken : 'Done'}</div>
          </div>
          <div class="vis-action-badge ${action.toLowerCase().includes('pop') ? 'action-pop' : 'action-push'}">
            Action: ${action || 'None'}
          </div>
        </div>
      </div>
    `;
  }

  renderFastSlowCanvas(canvas, step) {
    const nodes = step.nodes || [];
    const slowIdx = step.slow;
    const fastIdx = step.fast;
    const isCycle = step.cycleDetected;

    canvas.innerHTML = `
      <div class="vis-linked-list-container">
        ${nodes.map((val, idx) => {
          const isSlow = idx === slowIdx;
          const isFast = idx === fastIdx;

          return `
            <div class="vis-node-group">
              <div class="vis-pointer-marker top">
                ${isSlow ? '<span class="pointer-tag slow">🐢 Slow</span>' : ''}
                ${isFast ? '<span class="pointer-tag fast">🐇 Fast</span>' : ''}
              </div>
              <div class="vis-ll-node ${isSlow && isFast ? 'collision' : ''}">
                ${val}
              </div>
              ${idx < nodes.length - 1 ? '<div class="vis-arrow">→</div>' : ''}
            </div>
          `;
        }).join('')}
      </div>
      ${isCycle ? '<div class="vis-cycle-alert">🚨 Fast and Slow pointers met! Cycle detected!</div>' : ''}
    `;
  }

  renderKadaneCanvas(canvas, step) {
    const nums = step.array || [];
    const currentIdx = step.currentIdx;
    const currentSum = step.currentSum;
    const maxSum = step.maxSum;

    canvas.innerHTML = `
      <div class="vis-kadane-gauges">
        <div class="vis-gauge">
          <span>Current Subarray Sum</span>
          <strong style="color: var(--accent-cyan); font-size: 1.3rem;">${currentSum}</strong>
        </div>
        <div class="vis-gauge">
          <span>Max Sum Found So Far</span>
          <strong style="color: var(--diff-easy); font-size: 1.3rem;">${maxSum}</strong>
        </div>
      </div>
      <div class="vis-array-container">
        ${nums.map((x, idx) => `
          <div class="vis-array-col">
            <div class="vis-pointer-marker top">
              ${idx === currentIdx ? '<span class="pointer-tag left">i</span>' : ''}
            </div>
            <div class="vis-array-box ${idx === currentIdx ? 'active-element' : ''}">
              ${x}
            </div>
            <div class="vis-index-marker">${idx}</div>
          </div>
        `).join('')}
      </div>
    `;
  }

  renderTreeBfsCanvas(canvas, step) {
    const queue = step.queue || [];
    const visited = step.visited || [];
    const currentNode = step.currentNode;

    canvas.innerHTML = `
      <div class="vis-tree-bfs-stage">
        <div style="margin-bottom: 0.75rem;">
          <span style="font-size: 0.85rem; color: var(--text-muted);">Current Visiting Node:</span>
          <span class="vis-active-node-tag">${currentNode !== undefined ? currentNode : 'None'}</span>
        </div>
        <div class="vis-queue-container">
          <span style="font-size: 0.8rem; color: var(--text-muted); align-self: center;">FIFO Queue:</span>
          <div class="vis-queue-box">
            ${queue.length === 0 ? '<span style="color:var(--text-muted); font-size:0.8rem;">[Queue Empty]</span>' : queue.map(q => `<span class="queue-item">${q}</span>`).join(' → ')}
          </div>
        </div>
        <div style="margin-top: 1rem;">
          <span style="font-size: 0.85rem; color: var(--text-muted);">Visited Level Order:</span>
          <div style="display: flex; gap: 0.4rem; margin-top: 0.35rem; flex-wrap: wrap;">
            ${visited.map(v => `<span class="vis-visited-pill">${v}</span>`).join('')}
          </div>
        </div>
      </div>
    `;
  }

  renderGenericArrayCanvas(canvas, step) {
    const items = step.array || [];
    const activeIdx = step.activeIdx;

    canvas.innerHTML = `
      <div class="vis-array-container">
        ${items.map((val, idx) => `
          <div class="vis-array-col">
            <div class="vis-array-box ${idx === activeIdx ? 'active-element' : ''}">
              ${val}
            </div>
            <div class="vis-index-marker">${idx}</div>
          </div>
        `).join('')}
      </div>
    `;
  }
}

// Global instance
window.visualizerEngine = null;

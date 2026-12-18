// ==========================================================================
// RoRo Placement - Modular Step-Trace Visualization Engine
// Separates instrumented algorithm tracing from UI rendering & playback.
// ==========================================================================

(function (root) {
  'use strict';

  class TraceBuilder {
    constructor(meta) {
      this.meta = Object.assign({
        pattern: 'Algorithmic Pattern',
        visualKind: 'array',
        pseudocode: [],
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(1)',
        spaceNote: 'Constant auxiliary variables only.',
        defaultInput: '',
        inputPlaceholder: '',
        inputHint: ''
      }, meta || {});
      this.steps = [];
      this.comparisons = 0;
      this.swaps = 0;
      this.recursionDepth = 0;
    }

    addStep(cfg) {
      if (cfg.countComparison) this.comparisons++;
      if (cfg.countSwap) this.swaps++;
      if (cfg.recursionDepth !== undefined) this.recursionDepth = cfg.recursionDepth;

      const stepNumber = this.steps.length + 1;
      const step = {
        stepNumber,
        activeLine: cfg.activeLine || 1,
        operation: cfg.operation || 'STEP',
        title: cfg.title || `Step ${stepNumber}`,
        what: cfg.what || cfg.description || '',
        changing: cfg.changing || 'Evaluating current state',
        why: cfg.why || 'Progressing toward the algorithmic invariant.',
        next: cfg.next || 'Advance to the next iteration.',
        description: cfg.what || cfg.description || '',
        visualKind: cfg.visualKind || this.meta.visualKind,
        arrayState: cfg.arrayState ? [...cfg.arrayState] : (cfg.array ? [...cfg.array] : null),
        activeIndices: cfg.activeIndices ? [...cfg.activeIndices] : [],
        comparingIndices: cfg.comparingIndices ? [...cfg.comparingIndices] : [],
        swappedIndices: cfg.swappedIndices ? [...cfg.swappedIndices] : [],
        matchedIndices: cfg.matchedIndices ? [...cfg.matchedIndices] : [],
        windowRange: cfg.windowRange ? [...cfg.windowRange] : null,
        pointerPositions: cfg.pointerPositions ? Object.assign({}, cfg.pointerPositions) : {},
        variables: cfg.variables ? Object.assign({}, cfg.variables) : {},
        comparisonCount: this.comparisons,
        swapCount: this.swaps,
        recursionDepth: this.recursionDepth,
        // Specialized structures
        stack: cfg.stack ? [...cfg.stack] : null,
        queue: cfg.queue ? [...cfg.queue] : null,
        token: cfg.token,
        bars: cfg.bars ? cfg.bars.map(b => Object.assign({}, b)) : null,
        nodes: cfg.nodes ? cfg.nodes.map(n => (typeof n === 'object' ? Object.assign({}, n) : n)) : null,
        edges: cfg.edges ? cfg.edges.map(e => Object.assign({}, e)) : null,
        cycleTo: cfg.cycleTo !== undefined ? cfg.cycleTo : -1,
        visitedNodes: cfg.visitedNodes ? [...cfg.visitedNodes] : [],
        activeNode: cfg.activeNode !== undefined ? cfg.activeNode : null,
        dpTable: cfg.dpTable ? cfg.dpTable.map(r => (Array.isArray(r) ? [...r] : r)) : null,
        dpArray: cfg.dpArray ? [...cfg.dpArray] : null,
        reversedUntil: cfg.reversedUntil !== undefined ? cfg.reversedUntil : undefined,
        dpRowLabels: cfg.dpRowLabels || null,
        dpColLabels: cfg.dpColLabels || null,
        dpActiveCell: cfg.dpActiveCell || null,
        dpDeps: cfg.dpDeps || [],
        gridState: cfg.gridState ? cfg.gridState.map(r => [...r]) : null,
        gridActive: cfg.gridActive || null,
        gridHighlight: cfg.gridHighlight || [],
        hashBuckets: cfg.hashBuckets ? cfg.hashBuckets.map(b => [...b]) : null,
        activeBucket: cfg.activeBucket !== undefined ? cfg.activeBucket : -1,
        heapArray: cfg.heapArray ? [...cfg.heapArray] : null,
        callStack: cfg.callStack ? [...cfg.callStack] : null
      };
      this.steps.push(step);
      return step;
    }

    build(extra) {
      return Object.assign({}, this.meta, extra || {}, {
        steps: this.steps,
        totalSteps: this.steps.length
      });
    }
  }

  class VisPlaybackController {
    constructor(onChange, onPlayStateChange) {
      this.onChange = onChange;
      this.onPlayStateChange = onPlayStateChange;
      this.totalSteps = 0;
      this.currentIndex = 0;
      this.speed = 1;
      this.isPlaying = false;
      this.timer = null;
    }

    setTotalSteps(total) {
      this.stop();
      this.totalSteps = Math.max(0, total || 0);
      this.currentIndex = 0;
      this.emit();
    }

    getDelayMs() {
      const reduced = typeof window !== 'undefined' && window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const base = reduced ? 1300 : 1050;
      return Math.max(220, Math.round(base / (this.speed || 1)));
    }

    play() {
      if (this.totalSteps <= 1) return;
      if (this.currentIndex >= this.totalSteps - 1) {
        this.currentIndex = 0;
        this.emit();
      }
      this.isPlaying = true;
      if (this.onPlayStateChange) this.onPlayStateChange(true);
      this.scheduleNext();
    }

    scheduleNext() {
      if (this.timer) clearTimeout(this.timer);
      if (!this.isPlaying) return;
      this.timer = setTimeout(() => {
        if (!this.isPlaying) return;
        if (this.currentIndex < this.totalSteps - 1) {
          this.currentIndex++;
          this.emit();
          this.scheduleNext();
        } else {
          this.stop();
        }
      }, this.getDelayMs());
    }

    stop() {
      this.isPlaying = false;
      if (this.timer) {
        clearTimeout(this.timer);
        this.timer = null;
      }
      if (this.onPlayStateChange) this.onPlayStateChange(false);
    }

    togglePlay() {
      if (this.isPlaying) this.stop();
      else this.play();
    }

    stepForward() {
      this.stop();
      if (this.currentIndex < this.totalSteps - 1) {
        this.currentIndex++;
        this.emit();
      }
    }

    stepBackward() {
      this.stop();
      if (this.currentIndex > 0) {
        this.currentIndex--;
        this.emit();
      }
    }

    seek(index) {
      this.stop();
      const clamped = Math.max(0, Math.min(this.totalSteps - 1, index));
      this.currentIndex = clamped;
      this.emit();
    }

    reset() {
      this.stop();
      this.currentIndex = 0;
      this.emit();
    }

    setSpeed(multiplier) {
      this.speed = multiplier || 1;
      if (this.isPlaying) {
        this.scheduleNext();
      }
    }

    emit() {
      if (this.onChange) this.onChange(this.currentIndex);
    }
  }

  // Input parsing utilities shared by tracers
  function parseIntArray(str, fallback) {
    if (Array.isArray(str)) return str.map(Number).filter(n => !Number.isNaN(n));
    if (typeof str !== 'string') return fallback;
    const cleaned = str.replace(/[\[\]\s]+/g, ' ').trim();
    if (!cleaned) return null;
    const tokens = cleaned.split(/[,\s]+/).filter(Boolean);
    const nums = tokens.map(Number);
    if (nums.some(n => Number.isNaN(n))) return null;
    return nums;
  }

  function parseArrayAndTarget(raw, defaultArr, defaultTarget) {
    if (!raw || typeof raw !== 'string') return { arr: [...defaultArr], target: defaultTarget };
    const parts = raw.split('|').map(s => s.trim());
    const arr = parseIntArray(parts[0], null);
    if (!arr || arr.length === 0) {
      return { error: 'Enter a valid comma-separated list of integers, e.g. 2, 7, 11, 15 | 9' };
    }
    if (arr.length > 16) {
      return { error: 'Please keep array length ≤ 16 for clear step-by-step visualization.' };
    }
    let target = defaultTarget;
    if (parts.length > 1 && parts[1] !== '') {
      const parsedT = Number(parts[1]);
      if (Number.isNaN(parsedT)) {
        return { error: 'Target after "|" must be a valid integer.' };
      }
      target = parsedT;
    }
    return { arr, target };
  }

  function randomIntArray(len = 7, min = 1, max = 25) {
    const out = [];
    for (let i = 0; i < len; i++) {
      out.push(Math.floor(Math.random() * (max - min + 1)) + min);
    }
    return out;
  }

  root.VisEngineCore = {
    TraceBuilder,
    VisPlaybackController,
    parseIntArray,
    parseArrayAndTarget,
    randomIntArray
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = root.VisEngineCore;
  }
})(typeof window !== 'undefined' ? window : globalThis);

/**
 * DSA Placement Preparation - Master Question Bank (140 Questions + 15 Theory Topics)
 * Curated from "DSA Placement Preparation - Very Important Question Bank for Coding Interviews"
 * Combines all 11 modular topic datasets into a unified master dataset.
 */

if (typeof require !== 'undefined') {
  if (typeof global.ARRAY_PROBLEMS === 'undefined') {
    global.ARRAY_PROBLEMS = require('./data-arrays.js').ARRAY_PROBLEMS;
  }
  if (typeof global.LINKEDLIST_PROBLEMS === 'undefined') {
    global.LINKEDLIST_PROBLEMS = require('./data-linkedlists.js').LINKEDLIST_PROBLEMS;
  }
  if (typeof global.STACK_PROBLEMS === 'undefined') {
    global.STACK_PROBLEMS = require('./data-stacks.js').STACK_PROBLEMS;
  }
  if (typeof global.HASHING_PROBLEMS === 'undefined') {
    global.HASHING_PROBLEMS = require('./data-hashing.js').HASHING_PROBLEMS;
  }
  if (typeof global.SEARCHSORT_PROBLEMS === 'undefined') {
    const ssMod = require('./data-searchsort.js');
    global.SEARCHSORT_PROBLEMS = ssMod.SEARCHING_SORTING_PROBLEMS || ssMod.SEARCHSORT_PROBLEMS;
  }
  if (typeof global.TREE_PROBLEMS === 'undefined') {
    global.TREE_PROBLEMS = require('./data-trees.js').TREE_PROBLEMS;
  }
  if (typeof global.HEAP_PROBLEMS === 'undefined') {
    global.HEAP_PROBLEMS = require('./data-heaps.js').HEAP_PROBLEMS;
  }
  if (typeof global.GRAPH_PROBLEMS === 'undefined') {
    global.GRAPH_PROBLEMS = require('./data-graphs.js').GRAPH_PROBLEMS;
  }
  if (typeof global.RECURSION_PROBLEMS === 'undefined') {
    global.RECURSION_PROBLEMS = require('./data-recursion.js').RECURSION_PROBLEMS;
  }
  if (typeof global.GREEDY_PROBLEMS === 'undefined') {
    global.GREEDY_PROBLEMS = require('./data-greedy.js').GREEDY_PROBLEMS;
  }
  if (typeof global.DP_PROBLEMS === 'undefined') {
    global.DP_PROBLEMS = require('./data-dp.js').DP_PROBLEMS;
  }
  if (typeof global.THEORY_QUESTIONS === 'undefined') {
    const theoryModule = require('./data-theory.js');
    global.THEORY_QUESTIONS = theoryModule.THEORY_QUESTIONS;
    global.BEST_ORDER_ROADMAP = theoryModule.BEST_ORDER_ROADMAP;
  }
}

const DSA_SECTIONS = [
  {
    id: "arrays-strings",
    name: "Arrays & Strings",
    count: 20,
    icon: "grid",
    color: "#3b82f6",
    priority: "★★★",
    description: "Core arrays & strings: Kadane, 2-Sum, 3-Sum, Stock Buy/Sell, Sliding Window, Min Window Substring."
  },
  {
    id: "linked-lists",
    name: "Linked Lists",
    count: 12,
    icon: "link",
    color: "#8b5cf6",
    priority: "★★★",
    description: "Pointer manipulation: reverse iter/rec, cycle detection, merge sorted, palindrome, reverse k-group, clone with random."
  },
  {
    id: "stack-queue",
    name: "Stack & Queue",
    count: 13,
    icon: "layers",
    color: "#ec4899",
    priority: "★★★",
    description: "LIFO/FIFO mechanics: balanced parens, next greater element, stock span, largest rectangle, sliding window max."
  },
  {
    id: "hashing",
    name: "Hashing",
    count: 9,
    icon: "hash",
    color: "#f97316",
    priority: "★★★",
    description: "Hash tables: frequencies, longest consecutive sequence, subarray sum K, equal 0s/1s, 4-Sum, group anagrams."
  },
  {
    id: "searching-sorting",
    name: "Searching & Sorting",
    count: 13,
    icon: "search",
    color: "#06b6d4",
    priority: "★★★",
    description: "Binary search on values/answers, search in rotated arrays, merge sort, quick sort, Dutch national flag, inversions."
  },
  {
    id: "trees-bst",
    name: "Trees & BST",
    count: 17,
    icon: "git-commit",
    color: "#10b981",
    priority: "★★★",
    description: "Binary trees & BSTs: traversals (in/pre/post/level), height, diameter, LCA, max path sum, validate BST, BST CRUD."
  },
  {
    id: "heap-priority-queue",
    name: "Heap & Priority Queue",
    count: 7,
    icon: "zap",
    color: "#eab308",
    priority: "★★",
    description: "Min/Max heaps from scratch, bottom-up heapify in O(n), Kth elements, Top-K frequent, median stream, connect ropes."
  },
  {
    id: "graphs",
    name: "Graphs",
    count: 16,
    icon: "git-branch",
    color: "#6366f1",
    priority: "★★★",
    description: "Graph algorithms: BFS, DFS, cycle detection (undirected/directed), connected components, Dijkstra, Bellman-Ford, Topo sort, MST, DSU."
  },
  {
    id: "recursion-backtracking",
    name: "Recursion & Backtracking",
    count: 10,
    icon: "corner-down-right",
    color: "#14b8a6",
    priority: "★★",
    description: "Decision trees: power set, permutations, combination sum, valid parens, N-Queens, Rat in Maze, Sudoku, Word Search."
  },
  {
    id: "greedy",
    name: "Greedy Algorithms",
    count: 8,
    icon: "trending-up",
    color: "#84cc16",
    priority: "★★",
    description: "Greedy choice: activity selection, fractional knapsack, job sequencing, min platforms, jump game, gas station, merge intervals."
  },
  {
    id: "dynamic-programming",
    name: "Dynamic Programming",
    count: 15,
    icon: "cpu",
    color: "#ef4444",
    priority: "★★★",
    description: "DP mastery: Fibonacci, climbing stairs, house robber, 0/1 knapsack, unbounded knapsack, coin change, LCS, LIS, edit distance, MCM."
  }
];

function getDataset(name, fallbackName) {
  if (typeof window !== 'undefined') {
    if (window[name]) return window[name];
    if (fallbackName && window[fallbackName]) return window[fallbackName];
  }
  if (typeof globalThis !== 'undefined') {
    if (globalThis[name]) return globalThis[name];
    if (fallbackName && globalThis[fallbackName]) return globalThis[fallbackName];
  }
  if (typeof global !== 'undefined') {
    if (global[name]) return global[name];
    if (fallbackName && global[fallbackName]) return global[fallbackName];
  }
  return [];
}

const _ARRAY_PROBLEMS = typeof ARRAY_PROBLEMS !== 'undefined' ? ARRAY_PROBLEMS : getDataset('ARRAY_PROBLEMS');
const _LINKEDLIST_PROBLEMS = typeof LINKEDLIST_PROBLEMS !== 'undefined' ? LINKEDLIST_PROBLEMS : getDataset('LINKEDLIST_PROBLEMS');
const _STACK_PROBLEMS = typeof STACK_PROBLEMS !== 'undefined' ? STACK_PROBLEMS : getDataset('STACK_PROBLEMS');
const _HASHING_PROBLEMS = typeof HASHING_PROBLEMS !== 'undefined' ? HASHING_PROBLEMS : getDataset('HASHING_PROBLEMS');
const _SEARCHSORT_PROBLEMS = typeof SEARCHSORT_PROBLEMS !== 'undefined' ? SEARCHSORT_PROBLEMS : (typeof SEARCHING_SORTING_PROBLEMS !== 'undefined' ? SEARCHING_SORTING_PROBLEMS : getDataset('SEARCHSORT_PROBLEMS', 'SEARCHING_SORTING_PROBLEMS'));
const _TREE_PROBLEMS = typeof TREE_PROBLEMS !== 'undefined' ? TREE_PROBLEMS : getDataset('TREE_PROBLEMS');
const _HEAP_PROBLEMS = typeof HEAP_PROBLEMS !== 'undefined' ? HEAP_PROBLEMS : getDataset('HEAP_PROBLEMS');
const _GRAPH_PROBLEMS = typeof GRAPH_PROBLEMS !== 'undefined' ? GRAPH_PROBLEMS : getDataset('GRAPH_PROBLEMS');
const _RECURSION_PROBLEMS = typeof RECURSION_PROBLEMS !== 'undefined' ? RECURSION_PROBLEMS : getDataset('RECURSION_PROBLEMS');
const _GREEDY_PROBLEMS = typeof GREEDY_PROBLEMS !== 'undefined' ? GREEDY_PROBLEMS : getDataset('GREEDY_PROBLEMS');
const _DP_PROBLEMS = typeof DP_PROBLEMS !== 'undefined' ? DP_PROBLEMS : getDataset('DP_PROBLEMS');

const DSA_PROBLEMS = [
  ..._ARRAY_PROBLEMS,
  ..._LINKEDLIST_PROBLEMS,
  ..._STACK_PROBLEMS,
  ..._HASHING_PROBLEMS,
  ..._SEARCHSORT_PROBLEMS,
  ..._TREE_PROBLEMS,
  ..._HEAP_PROBLEMS,
  ..._GRAPH_PROBLEMS,
  ..._RECURSION_PROBLEMS,
  ..._GREEDY_PROBLEMS,
  ..._DP_PROBLEMS
];

const _THEORY_QUESTIONS = typeof THEORY_QUESTIONS !== 'undefined' ? THEORY_QUESTIONS : (typeof window !== 'undefined' && window.THEORY_QUESTIONS) || (typeof globalThis !== 'undefined' && globalThis.THEORY_QUESTIONS) || [];
const _BEST_ORDER_ROADMAP = typeof BEST_ORDER_ROADMAP !== 'undefined' ? BEST_ORDER_ROADMAP : (typeof window !== 'undefined' && window.BEST_ORDER_ROADMAP) || (typeof globalThis !== 'undefined' && globalThis.BEST_ORDER_ROADMAP) || {};

// Expose universally to window and globalThis in browsers
if (typeof window !== 'undefined') {
  window.DSA_SECTIONS = DSA_SECTIONS;
  window.DSA_PROBLEMS = DSA_PROBLEMS;
  window.THEORY_QUESTIONS = _THEORY_QUESTIONS;
  window.BEST_ORDER_ROADMAP = _BEST_ORDER_ROADMAP;
}
if (typeof globalThis !== 'undefined') {
  globalThis.DSA_SECTIONS = DSA_SECTIONS;
  globalThis.DSA_PROBLEMS = DSA_PROBLEMS;
  globalThis.THEORY_QUESTIONS = _THEORY_QUESTIONS;
  globalThis.BEST_ORDER_ROADMAP = _BEST_ORDER_ROADMAP;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    DSA_SECTIONS,
    DSA_PROBLEMS,
    THEORY_QUESTIONS: _THEORY_QUESTIONS,
    BEST_ORDER_ROADMAP: _BEST_ORDER_ROADMAP
  };
}

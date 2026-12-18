// ==========================================================================
// RoRo Placement - Advanced Pattern Tracers & Unified 140-Problem Resolver
// Covers: Trees & BST, Graphs, DP & Backtracking, Heaps, Hashing, Greedy
// ==========================================================================

(function (root) {
  'use strict';

  const core = root.VisEngineCore || (typeof require !== 'undefined' ? require('./vis-engine.js') : null);
  const linear = root.VisLinearTracers || (typeof require !== 'undefined' ? require('./vis-tracers-linear.js') : null);
  const { TraceBuilder, parseIntArray, parseArrayAndTarget, randomIntArray } = core;

  function buildTreeNodesFromLevelArray(arr) {
    const nodes = [];
    const edges = [];
    if (!arr || !arr.length) return { nodes, edges };
    const maxLevels = Math.ceil(Math.log2(arr.length + 1));
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] === null || arr[i] === undefined) continue;
      const level = Math.floor(Math.log2(i + 1));
      const levelStart = (1 << level) - 1;
      const posInLevel = i - levelStart;
      const countInLevel = 1 << level;
      const x = Math.round(((posInLevel + 0.5) / countInLevel) * 540 + 20);
      const y = 42 + level * Math.max(58, Math.floor(175 / Math.max(1, maxLevels - 1)));
      nodes.push({ id: i, label: String(arr[i]), x, y, val: arr[i] });
      const parent = Math.floor((i - 1) / 2);
      if (i > 0 && arr[parent] !== null && arr[parent] !== undefined) {
        edges.push({ from: parent, to: i });
      }
    }
    return { nodes, edges };
  }

  // 10. Binary Tree & BST Tracer (BFS Level-Order, DFS Pre/In/Post, BST Search/Insert)
  function traceTree(problem, customRaw) {
    const id = problem.id;
    const isBfs = id === 'tree_2' || id === 'tree_10' || id === 'tree_11';
    const isBst = id === 'tree_13' || id === 'tree_14' || id === 'tree_15' || id === 'tree_16' || id === 'tree_17';
    const defaultArr = isBst ? [8, 4, 12, 2, 6, 10, 14] : [1, 2, 3, 4, 5, 6, 7];

    let arr = [...defaultArr];
    let searchKey = 6;
    if (customRaw) {
      if (isBst && customRaw.includes('|')) {
        const p = parseArrayAndTarget(customRaw, defaultArr, 6);
        if (p.error) return { error: p.error };
        arr = p.arr.slice(0, 15);
        searchKey = p.target;
      } else {
        const parsed = parseIntArray(customRaw, null);
        if (!parsed || !parsed.length) return { error: 'Enter level-order integers like 1, 2, 3, 4, 5, 6, 7' };
        arr = parsed.slice(0, 15);
      }
    }

    const { nodes, edges } = buildTreeNodesFromLevelArray(arr);
    const nodeById = Object.fromEntries(nodes.map(n => [n.id, n]));

    if (isBst) {
      const tb = new TraceBuilder({
        pattern: 'Binary Search Tree (BST) Search & Invariant',
        visualKind: 'tree',
        timeComplexity: 'O(H) = O(log N) avg',
        spaceComplexity: 'O(H)',
        spaceNote: 'BST property (left < root < right) halves search space per level.',
        defaultInput: `${arr.join(', ')} | ${searchKey}`,
        inputPlaceholder: '8, 4, 12, 2, 6, 10, 14 | 6',
        inputHint: 'Level-order BST values | target key',
        pseudocode: [
          'curr = root',
          'while curr != null:',
          '  if curr.val == target: return curr',
          '  if target < curr.val: curr = curr.left',
          '  else: curr = curr.right',
          'return null'
        ]
      });
      let curr = 0;
      const visited = [];
      let found = false;
      while (curr < arr.length && nodeById[curr]) {
        const val = arr[curr];
        visited.push(curr);
        const eq = val === searchKey;
        const goLeft = searchKey < val;
        tb.addStep({
          activeLine: eq ? 3 : (goLeft ? 4 : 5),
          operation: eq ? 'FOUND' : 'COMPARE',
          countComparison: true,
          title: eq ? `Found ${searchKey} at Node ${val}` : `Compare target (${searchKey}) vs Node ${val}`,
          what: eq ? `Node value ${val} equals target ${searchKey}!` : `${searchKey} ${goLeft ? '<' : '>'} ${val}, move to ${goLeft ? 'left' : 'right'} child.`,
          changing: eq ? `found = ${val}` : `curr -> ${goLeft ? 'left' : 'right'}`,
          why: 'BST invariant guarantees smaller values lie left and larger values lie right.',
          next: eq ? 'Search complete.' : 'Descend one tree level.',
          nodes, edges, activeNode: curr, visitedNodes: visited,
          matchedIndices: eq ? [curr] : [],
          variables: { currVal: val, target: searchKey, direction: eq ? 'MATCH' : (goLeft ? 'LEFT' : 'RIGHT') }
        });
        if (eq) { found = true; break; }
        curr = goLeft ? 2 * curr + 1 : 2 * curr + 2;
      }
      if (!found) {
        tb.addStep({
          activeLine: 6, operation: 'DONE', title: `Key ${searchKey} Not in BST`,
          what: `Reached null child; ${searchKey} does not exist in BST.`,
          changing: 'curr = null', why: 'All possible BST paths eliminated.', next: 'Done.',
          nodes, edges, visitedNodes: visited, variables: { target: searchKey, result: 'null' }
        });
      }
      return tb.build({
        examples: [
          { label: 'Found 6', input: '8, 4, 12, 2, 6, 10, 14 | 6', expected: 'Found Node 6' },
          { label: 'Not Found 9', input: '8, 4, 12, 2, 6, 10, 14 | 9', expected: 'null' }
        ],
        randomGenerator: () => `8, 4, 12, 2, 6, 10, 14 | ${[2, 6, 10, 14, 9][Math.floor(Math.random() * 5)]}`
      });
    }

    if (isBfs) {
      const tb = new TraceBuilder({
        pattern: 'Binary Tree Level-Order (BFS)',
        visualKind: 'tree',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(W) ≤ O(N)',
        spaceNote: 'FIFO queue holds at most the widest tree level.',
        defaultInput: arr.join(', '),
        inputPlaceholder: '1, 2, 3, 4, 5, 6, 7',
        inputHint: 'Level-order tree nodes',
        pseudocode: [
          'queue = [root], order = []',
          'while queue not empty:',
          '  node = queue.dequeue()',
          '  order.append(node.val)',
          '  if node.left: queue.enqueue(node.left)',
          '  if node.right: queue.enqueue(node.right)'
        ]
      });
      const q = [0];
      const visited = [];
      tb.addStep({
        activeLine: 1, operation: 'INIT', title: 'Enqueue Root Node',
        what: `Initialize FIFO queue with root (${arr[0]}).`,
        changing: `queue = [${arr[0]}]`, why: 'BFS visits nodes level by level using a queue.',
        next: 'Dequeue front node and enqueue its children.',
        nodes, edges, queue: [arr[0]], visitedNodes: [], activeNode: 0,
        variables: { queue: `[${arr[0]}]`, visited: '[]' }
      });
      while (q.length) {
        const idx = q.shift();
        visited.push(idx);
        const left = 2 * idx + 1, right = 2 * idx + 2;
        if (nodeById[left]) q.push(left);
        if (nodeById[right]) q.push(right);
        tb.addStep({
          activeLine: 4, operation: 'VISIT', title: `Visit Node ${arr[idx]}`,
          what: `Dequeue ${arr[idx]}, record in level-order, and enqueue existing children.`,
          changing: `visited += ${arr[idx]}`,
          why: 'FIFO ordering ensures all nodes at depth d finish before depth d+1.',
          next: q.length ? `Dequeue next node (${arr[q[0]]}).` : 'Queue is empty!',
          nodes, edges, activeNode: idx, visitedNodes: visited,
          queue: q.map(i => arr[i]),
          variables: { visiting: arr[idx], queue: `[${q.map(i => arr[i]).join(', ')}]`, order: `[${visited.map(i => arr[i]).join(', ')}]` }
        });
      }
      return tb.build({
        examples: [
          { label: 'Complete Tree (7)', input: '1, 2, 3, 4, 5, 6, 7', expected: '[1,2,3,4,5,6,7]' },
          { label: '5 Nodes', input: '10, 20, 30, 40, 50', expected: '[10,20,30,40,50]' }
        ],
        randomGenerator: () => randomIntArray(7, 1, 50).join(', ')
      });
    }

    // DFS Preorder / Inorder / Postorder
    const mode = problem.title.toLowerCase().includes('inorder') ? 'Inorder'
      : (problem.title.toLowerCase().includes('postorder') ? 'Postorder' : 'Preorder');
    const tb = new TraceBuilder({
      pattern: `Binary Tree DFS (${mode})`,
      visualKind: 'tree',
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(H)',
      spaceNote: 'Recursion call stack depth equals tree height H.',
      defaultInput: arr.join(', '),
      inputPlaceholder: '1, 2, 3, 4, 5, 6, 7',
      inputHint: 'Level-order tree nodes',
      pseudocode: [
        `dfs(${mode}):`,
        '  if node == null: return',
        mode === 'Preorder' ? '  visit(node) // Root first' : '  dfs(node.left)',
        mode === 'Inorder' ? '  visit(node) // Root middle' : (mode === 'Preorder' ? '  dfs(node.left)' : '  dfs(node.right)'),
        mode === 'Postorder' ? '  visit(node) // Root last' : '  dfs(node.right)'
      ]
    });
    const visited = [];
    const callStack = [];
    function dfs(idx, depth) {
      if (!nodeById[idx]) return;
      callStack.push(`node(${arr[idx]})`);
      if (mode === 'Preorder') {
        visited.push(idx);
        tb.addStep({
          activeLine: 3, operation: 'VISIT', recursionDepth: depth,
          title: `Preorder Visit ${arr[idx]}`,
          what: `Visit node ${arr[idx]} before exploring left and right subtrees.`,
          changing: `order += ${arr[idx]}`, why: 'Preorder processes Root -> Left -> Right.',
          next: 'Recurse on left child.',
          nodes, edges, activeNode: idx, visitedNodes: visited, callStack: [...callStack],
          variables: { current: arr[idx], depth, order: `[${visited.map(i => arr[i]).join(', ')}]` }
        });
      }
      dfs(2 * idx + 1, depth + 1);
      if (mode === 'Inorder') {
        visited.push(idx);
        tb.addStep({
          activeLine: 4, operation: 'VISIT', recursionDepth: depth,
          title: `Inorder Visit ${arr[idx]}`,
          what: `Left subtree finished; now visit ${arr[idx]}.`,
          changing: `order += ${arr[idx]}`, why: 'Inorder processes Left -> Root -> Right.',
          next: 'Recurse on right child.',
          nodes, edges, activeNode: idx, visitedNodes: visited, callStack: [...callStack],
          variables: { current: arr[idx], depth, order: `[${visited.map(i => arr[i]).join(', ')}]` }
        });
      }
      dfs(2 * idx + 2, depth + 1);
      if (mode === 'Postorder') {
        visited.push(idx);
        tb.addStep({
          activeLine: 5, operation: 'VISIT', recursionDepth: depth,
          title: `Postorder Visit ${arr[idx]}`,
          what: `Both subtrees finished; visit ${arr[idx]} bottom-up.`,
          changing: `order += ${arr[idx]}`, why: 'Postorder processes Left -> Right -> Root.',
          next: 'Return to parent call frame.',
          nodes, edges, activeNode: idx, visitedNodes: visited, callStack: [...callStack],
          variables: { current: arr[idx], depth, order: `[${visited.map(i => arr[i]).join(', ')}]` }
        });
      }
      callStack.pop();
    }
    dfs(0, 1);

    return tb.build({
      examples: [
        { label: '7-Node Tree', input: '1, 2, 3, 4, 5, 6, 7', expected: `${mode} Traversal` },
        { label: '5-Node Tree', input: '10, 20, 30, 40, 50', expected: `${mode} Traversal` }
      ],
      randomGenerator: () => randomIntArray(7, 1, 30).join(', ')
    });
  }

  // 11. Graph Tracer (BFS, DFS, Topological Sort Kahn's, Dijkstra Shortest Path, Cycle Detection)
  function traceGraph(problem, customRaw) {
    const id = problem.id;
    const isDijkstra = id === 'graph_9' || id === 'graph_10' || id === 'graph_14' || id === 'graph_15';
    const isTopo = id === 'graph_12' || id === 'graph_13' || id === 'graph_5';
    const isDfs = id === 'graph_3' || id === 'graph_4' || id === 'graph_6';

    const nodes = [
      { id: 0, label: '0', x: 90, y: 120 },
      { id: 1, label: '1', x: 220, y: 50 },
      { id: 2, label: '2', x: 220, y: 195 },
      { id: 3, label: '3', x: 370, y: 50 },
      { id: 4, label: '4', x: 370, y: 195 },
      { id: 5, label: '5', x: 495, y: 120 }
    ];

    if (isDijkstra) {
      const edges = [
        { from: 0, to: 1, weight: 4 }, { from: 0, to: 2, weight: 2 },
        { from: 1, to: 2, weight: 1 }, { from: 1, to: 3, weight: 5 },
        { from: 2, to: 4, weight: 8 }, { from: 2, to: 3, weight: 3 },
        { from: 3, to: 5, weight: 2 }, { from: 4, to: 5, weight: 6 }
      ];
      const adj = Array.from({ length: 6 }, () => []);
      edges.forEach(e => { adj[e.from].push([e.to, e.weight]); adj[e.to].push([e.from, e.weight]); });

      const tb = new TraceBuilder({
        pattern: "Dijkstra's Shortest Path (Min-Heap)",
        visualKind: 'graph',
        timeComplexity: 'O((V + E) log V)',
        spaceComplexity: 'O(V + E)',
        spaceNote: 'Distance array dist[] + priority queue.',
        defaultInput: 'Start: 0',
        inputPlaceholder: 'Start node (0..5)',
        inputHint: 'Start vertex 0..5',
        pseudocode: [
          'dist = [INF]*V; dist[src] = 0',
          'pq = [(0, src)]',
          'while pq not empty:',
          '  d, u = pq.popMin()',
          '  for v, w in adj[u]:',
          '    if dist[u] + w < dist[v]:',
          '      dist[v] = dist[u] + w; pq.push((dist[v], v))'
        ]
      });
      const start = Math.max(0, Math.min(5, parseInt((customRaw || '0').replace(/\D/g, ''), 10) || 0));
      const dist = Array(6).fill(Infinity);
      dist[start] = 0;
      const visited = [];
      const pq = [[0, start]];
      tb.addStep({
        activeLine: 1, operation: 'INIT', title: `Initialize dist[${start}] = 0`,
        what: `Set dist[${start}] = 0 and all other vertices to ∞.`,
        changing: `dist[${start}] = 0`, why: 'Greedy shortest-path picks closest unsettled vertex next.',
        next: 'Pop minimum distance vertex from priority queue.',
        nodes, edges, activeNode: start, visitedNodes: [],
        variables: { src: start, dist: dist.map(d => d === Infinity ? '∞' : d).join(', ') }
      });
      while (pq.length) {
        pq.sort((a, b) => a[0] - b[0]);
        const [d, u] = pq.shift();
        if (visited.includes(u)) continue;
        visited.push(u);
        for (const [v, w] of adj[u]) {
          if (dist[u] + w < dist[v]) {
            dist[v] = dist[u] + w;
            pq.push([dist[v], v]);
            tb.addStep({
              activeLine: 7, operation: 'RELAX', countComparison: true,
              title: `Relax Edge ${u} -> ${v} (w=${w}): dist[${v}] = ${dist[v]}`,
              what: `Found shorter path to node ${v} via ${u}: ${d} + ${w} = ${dist[v]}.`,
              changing: `dist[${v}] = ${dist[v]}`,
              why: 'Edge relaxation updates best-known distance when a shorter route appears.',
              next: 'Continue relaxing neighbors or pop next min from PQ.',
              nodes, edges, activeNode: v, visitedNodes: visited,
              variables: { u, v, weight: w, dist: dist.map(x => x === Infinity ? '∞' : x).join(', ') }
            });
          }
        }
      }
      return tb.build({
        examples: [{ label: 'Source 0', input: '0', expected: 'dist=[0,3,2,5,10,7]' }],
        randomGenerator: () => String(Math.floor(Math.random() * 6))
      });
    }

    if (isTopo) {
      const edges = [
        { from: 0, to: 1, directed: true }, { from: 0, to: 2, directed: true },
        { from: 1, to: 3, directed: true }, { from: 2, to: 3, directed: true },
        { from: 2, to: 4, directed: true }, { from: 3, to: 5, directed: true },
        { from: 4, to: 5, directed: true }
      ];
      const indeg = [0, 1, 1, 2, 1, 2];
      const adj = [[1, 2], [3], [3, 4], [5], [5], []];
      const tb = new TraceBuilder({
        pattern: "Topological Sort (Kahn's BFS)",
        visualKind: 'graph',
        timeComplexity: 'O(V + E)',
        spaceComplexity: 'O(V)',
        spaceNote: 'Indegree array + queue of zero-indegree nodes.',
        defaultInput: 'DAG 6 Nodes',
        inputPlaceholder: 'DAG 6 Nodes',
        inputHint: 'Pre-configured 6-node DAG',
        pseudocode: [
          'compute indegree[0..V-1]',
          'queue = [v for v if indegree[v] == 0]',
          'while queue not empty:',
          '  u = queue.dequeue(); topo.append(u)',
          '  for v in adj[u]:',
          '    indegree[v]--; if indegree[v] == 0: queue.enqueue(v)'
        ]
      });
      const q = [0];
      const topo = [];
      tb.addStep({
        activeLine: 2, operation: 'INIT', title: 'Enqueue Zero-Indegree Vertices',
        what: 'Node 0 has indegree 0, so enqueue it first.',
        changing: 'queue = [0]', why: 'Nodes with no prerequisites can execute immediately.',
        next: 'Dequeue 0 and decrement neighbor indegrees.',
        nodes, edges, queue: [...q], activeNode: 0, visitedNodes: [],
        variables: { indegrees: indeg.join(', '), queue: '[0]', topo: '[]' }
      });
      while (q.length) {
        const u = q.shift();
        topo.push(u);
        for (const v of adj[u]) {
          indeg[v]--;
          if (indeg[v] === 0) q.push(v);
        }
        tb.addStep({
          activeLine: 4, operation: 'VISIT', title: `Emit Node ${u} to Topological Order`,
          what: `Dequeue ${u}, append to topological order, decrement indegrees of [${adj[u].join(', ')}].`,
          changing: `topo = [${topo.join(', ')}]`,
          why: 'Removing u satisfies prerequisite edges for its neighbors.',
          next: q.length ? `Process next zero-indegree node (${q[0]}).` : 'All DAG nodes ordered!',
          nodes, edges, activeNode: u, visitedNodes: [...topo], queue: [...q],
          variables: { emitted: u, indegrees: indeg.join(', '), queue: `[${q.join(', ')}]`, topo: `[${topo.join(', ')}]` }
        });
      }
      return tb.build({ examples: [{ label: '6-Node DAG', input: 'DAG 6 Nodes', expected: '[0, 1, 2, 3, 4, 5]' }] });
    }

    // BFS or DFS Graph Traversal
    const edges = [
      { from: 0, to: 1 }, { from: 0, to: 2 },
      { from: 1, to: 3 }, { from: 2, to: 4 },
      { from: 3, to: 5 }, { from: 4, to: 5 }, { from: 1, to: 2 }
    ];
    const adj = Array.from({ length: 6 }, () => []);
    edges.forEach(e => { adj[e.from].push(e.to); adj[e.to].push(e.from); });
    const start = Math.max(0, Math.min(5, parseInt((customRaw || '0').replace(/\D/g, ''), 10) || 0));

    const tb = new TraceBuilder({
      pattern: isDfs ? 'Graph DFS Traversal' : 'Graph BFS Traversal',
      visualKind: 'graph',
      timeComplexity: 'O(V + E)',
      spaceComplexity: 'O(V)',
      spaceNote: isDfs ? 'Visited set + recursion stack.' : 'Visited set + FIFO queue.',
      defaultInput: String(start),
      inputPlaceholder: '0',
      inputHint: 'Start vertex 0..5',
      pseudocode: isDfs ? [
        'dfs(u):',
        '  visited.add(u)',
        '  for v in adj[u]:',
        '    if v not in visited: dfs(v)'
      ] : [
        'queue = [src], visited = {src}',
        'while queue not empty:',
        '  u = queue.dequeue()',
        '  for v in adj[u]:',
        '    if v not in visited: visited.add(v); queue.enqueue(v)'
      ]
    });

    const visited = [];
    if (isDfs) {
      function dfs(u, depth) {
        visited.push(u);
        tb.addStep({
          activeLine: 2, operation: 'VISIT', recursionDepth: depth,
          title: `DFS Visit Vertex ${u}`,
          what: `Mark vertex ${u} visited and explore neighbors [${adj[u].join(', ')}].`,
          changing: `visited += ${u}`, why: 'DFS explores deep along each branch before backtracking.',
          next: 'Check unvisited neighbors.',
          nodes, edges, activeNode: u, visitedNodes: [...visited],
          variables: { current: u, depth, order: `[${visited.join(', ')}]` }
        });
        for (const v of adj[u]) {
          if (!visited.includes(v)) dfs(v, depth + 1);
        }
      }
      dfs(start, 1);
    } else {
      const q = [start];
      visited.push(start);
      while (q.length) {
        const u = q.shift();
        for (const v of adj[u]) {
          if (!visited.includes(v)) {
            visited.push(v);
            q.push(v);
          }
        }
        tb.addStep({
          activeLine: 3, operation: 'VISIT', title: `BFS Visit Vertex ${u}`,
          what: `Dequeue ${u}; enqueue newly discovered neighbors.`,
          changing: `active = ${u}`, why: 'BFS visits nodes in increasing hop distance from source.',
          next: q.length ? `Dequeue ${q[0]}.` : 'All reachable vertices visited.',
          nodes, edges, activeNode: u, visitedNodes: [...visited], queue: [...q],
          variables: { current: u, queue: `[${q.join(', ')}]`, visited: `[${visited.join(', ')}]` }
        });
      }
    }
    return tb.build({
      examples: [
        { label: 'Start at 0', input: '0', expected: 'All 6 vertices visited' },
        { label: 'Start at 3', input: '3', expected: 'Traversal from 3' }
      ],
      randomGenerator: () => String(Math.floor(Math.random() * 6))
    });
  }

  // 12. Dynamic Programming (Fibonacci, 0/1 Knapsack, LCS, LIS / House Robber)
  function traceDp(problem, customRaw) {
    const id = problem.id;
    const isFib = id === 'dp_1' || id === 'dp_2';
    const isKnapsack = id === 'dp_4' || id === 'dp_5' || id === 'dp_7' || id === 'dp_8';
    const isLcs = id === 'dp_9' || id === 'dp_11' || id === 'dp_12';

    if (isFib) {
      const n = Math.max(2, Math.min(10, parseInt((customRaw || '6').replace(/\D/g, ''), 10) || 6));
      const tb = new TraceBuilder({
        pattern: '1D DP Tabulation (Fibonacci)',
        visualKind: 'array',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(N) -> O(1)',
        spaceNote: 'Bottom-up DP avoids exponential O(2^N) recomputation.',
        defaultInput: String(n),
        inputPlaceholder: '6',
        inputHint: 'Integer N (2..10)',
        pseudocode: [
          'dp = [0] * (n + 1)',
          'dp[0] = 0, dp[1] = 1',
          'for i = 2 to n:',
          '  dp[i] = dp[i - 1] + dp[i - 2]',
          'return dp[n]'
        ]
      });
      const dp = Array(n + 1).fill(0);
      dp[1] = 1;
      tb.addStep({
        activeLine: 2, operation: 'INIT', title: 'Base Cases dp[0]=0, dp[1]=1',
        what: 'Seed base values dp[0] = 0 and dp[1] = 1.',
        changing: 'dp[0]=0, dp[1]=1', why: 'Every subproblem builds from these two base states.',
        next: 'Fill dp[2..n] iteratively.',
        arrayState: dp, matchedIndices: [0, 1], variables: { n, 'dp[0]': 0, 'dp[1]': 1 }
      });
      for (let i = 2; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
        tb.addStep({
          activeLine: 4, operation: 'DP_UPDATE',
          title: `dp[${i}] = dp[${i - 1}] (${dp[i - 1]}) + dp[${i - 2}] (${dp[i - 2]}) = ${dp[i]}`,
          what: `Compute dp[${i}] = ${dp[i - 1]} + ${dp[i - 2]} = ${dp[i]}.`,
          changing: `dp[${i}] = ${dp[i]}`,
          why: 'Reuses already cached subproblems in O(1) instead of recursing.',
          next: i < n ? `Compute dp[${i + 1}].` : `Final answer F(${n}) = ${dp[n]}.`,
          arrayState: dp, activeIndices: [i], comparingIndices: [i - 1, i - 2],
          variables: { i, 'dp[i-1]': dp[i - 1], 'dp[i-2]': dp[i - 2], 'dp[i]': dp[i] }
        });
      }
      return tb.build({
        examples: [{ label: 'N = 6', input: '6', expected: '8' }, { label: 'N = 8', input: '8', expected: '21' }],
        randomGenerator: () => String(Math.floor(Math.random() * 6) + 4)
      });
    }

    if (isLcs) {
      let s1 = 'ABCBD', s2 = 'BDCAB';
      if (customRaw && customRaw.includes(',')) {
        const parts = customRaw.split(',').map(s => s.trim().toUpperCase().slice(0, 7));
        if (parts[0] && parts[1]) { s1 = parts[0]; s2 = parts[1]; }
      }
      const m = s1.length, n = s2.length;
      const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
      const tb = new TraceBuilder({
        pattern: '2D DP Table (Longest Common Subsequence)',
        visualKind: 'dp-table',
        timeComplexity: 'O(M x N)',
        spaceComplexity: 'O(M x N)',
        spaceNote: '2D table of size (M+1) x (N+1) stores prefix LCS lengths.',
        defaultInput: `${s1}, ${s2}`,
        inputPlaceholder: 'ABCBD, BDCAB',
        inputHint: 'Two short strings separated by comma',
        pseudocode: [
          'dp = zeros(m + 1, n + 1)',
          'for i = 1 to m:',
          '  for j = 1 to n:',
          '    if s1[i-1] == s2[j-1]: dp[i][j] = 1 + dp[i-1][j-1]',
          '    else: dp[i][j] = max(dp[i-1][j], dp[i][j-1])'
        ]
      });
      tb.addStep({
        activeLine: 1, operation: 'INIT', title: 'Initialize (M+1) x (N+1) DP Table',
        what: `Empty string base row 0 and col 0 are initialized to 0.`,
        changing: 'dp[0][*] = 0, dp[*][0] = 0',
        why: 'LCS with an empty string has length 0.',
        next: 'Fill table row by row.',
        dpTable: dp, dpRowLabels: ['∅', ...s1.split('')], dpColLabels: ['∅', ...s2.split('')],
        variables: { s1, s2 }
      });
      for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
          const match = s1[i - 1] === s2[j - 1];
          dp[i][j] = match ? 1 + dp[i - 1][j - 1] : Math.max(dp[i - 1][j], dp[i][j - 1]);
          tb.addStep({
            activeLine: match ? 4 : 5, operation: 'DP_UPDATE', countComparison: true,
            title: match ? `Match '${s1[i - 1]}' == '${s2[j - 1]}' -> dp[${i}][${j}] = ${dp[i][j]}`
              : `No match '${s1[i - 1]}' != '${s2[j - 1]}' -> max(${dp[i - 1][j]}, ${dp[i][j - 1]}) = ${dp[i][j]}`,
            what: match
              ? `Characters match! Add 1 to diagonal dp[${i - 1}][${j - 1}] (${dp[i - 1][j - 1]}).`
              : `Mismatch: carry forward max of top dp[${i - 1}][${j}] and left dp[${i}][${j - 1}].`,
            changing: `dp[${i}][${j}] = ${dp[i][j]}`,
            why: 'Builds optimal LCS for prefixes s1[0..i) and s2[0..j).',
            next: 'Proceed to next table cell.',
            dpTable: dp, dpRowLabels: ['∅', ...s1.split('')], dpColLabels: ['∅', ...s2.split('')],
            dpActiveCell: [i, j],
            dpDeps: match ? [[i - 1, j - 1]] : [[i - 1, j], [i, j - 1]],
            variables: { i, j, char1: s1[i - 1], char2: s2[j - 1], cellVal: dp[i][j] }
          });
        }
      }
      return tb.build({
        examples: [
          { label: 'ABCBD vs BDCAB', input: 'ABCBD, BDCAB', expected: 'LCS Length = 3' },
          { label: 'AGGTAB vs GXTXAYB', input: 'AGGTAB, GXTXAYB', expected: 'LCS Length = 4' }
        ],
        randomGenerator: () => 'ACE, ABCDE'
      });
    }

    if (isKnapsack) {
      const weights = [1, 3, 4], values = [15, 20, 30], W = 4;
      const n = weights.length;
      const dp = Array.from({ length: n + 1 }, () => Array(W + 1).fill(0));
      const tb = new TraceBuilder({
        pattern: '2D DP Table (0/1 Knapsack)',
        visualKind: 'dp-table',
        timeComplexity: 'O(N x W)',
        spaceComplexity: 'O(N x W)',
        spaceNote: 'dp[i][w] = max value using first i items with capacity w.',
        defaultInput: 'weights=[1,3,4], values=[15,20,30], W=4',
        inputPlaceholder: 'weights=[1,3,4], values=[15,20,30], W=4',
        inputHint: 'Classic 0/1 Knapsack instance',
        pseudocode: [
          'for i = 1 to n:',
          '  for w = 0 to W:',
          '    skip = dp[i-1][w]',
          '    take = (wt[i-1] <= w) ? val[i-1] + dp[i-1][w - wt[i-1]] : 0',
          '    dp[i][w] = max(skip, take)'
        ]
      });
      for (let i = 1; i <= n; i++) {
        for (let w = 1; w <= W; w++) {
          const skip = dp[i - 1][w];
          const canTake = weights[i - 1] <= w;
          const take = canTake ? values[i - 1] + dp[i - 1][w - weights[i - 1]] : 0;
          dp[i][w] = Math.max(skip, take);
          tb.addStep({
            activeLine: 5, operation: 'DP_UPDATE', countComparison: true,
            title: `Item ${i} (wt=${weights[i - 1]}, val=${values[i - 1]}), cap=${w} -> ${dp[i][w]}`,
            what: canTake
              ? `Max of skip (${skip}) vs take (${values[i - 1]} + dp[${i - 1}][${w - weights[i - 1]}] = ${take}).`
              : `Weight ${weights[i - 1]} > capacity ${w}; must skip (${skip}).`,
            changing: `dp[${i}][${w}] = ${dp[i][w]}`,
            why: 'Each item is either included once or excluded.',
            next: 'Advance capacity w.',
            dpTable: dp,
            dpRowLabels: ['0 items', ...weights.map((wt, idx) => `#${idx + 1}(w${wt},$${values[idx]})`)],
            dpColLabels: Array.from({ length: W + 1 }, (_, k) => `W=${k}`),
            dpActiveCell: [i, w],
            dpDeps: canTake ? [[i - 1, w], [i - 1, w - weights[i - 1]]] : [[i - 1, w]],
            variables: { i, w, skip, take, best: dp[i][w] }
          });
        }
      }
      return tb.build({ examples: [{ label: 'Capacity W=4', input: 'weights=[1,3,4], values=[15,20,30], W=4', expected: '35' }] });
    }

    // 1D DP: LIS (default for other DP problems)
    const defaultArr = [10, 9, 2, 5, 3, 7, 101, 18];
    const nums = customRaw ? parseIntArray(customRaw, null) : [...defaultArr];
    if (!nums || !nums.length) return { error: 'Enter valid integers like 10, 9, 2, 5, 3, 7' };
    const dp = Array(nums.length).fill(1);
    const tb = new TraceBuilder({
      pattern: '1D DP (Longest Increasing Subsequence)',
      visualKind: 'array',
      timeComplexity: 'O(N²)',
      spaceComplexity: 'O(N)',
      spaceNote: 'dp[i] stores LIS length ending at index i.',
      defaultInput: defaultArr.join(', '),
      inputPlaceholder: '10, 9, 2, 5, 3, 7, 101, 18',
      inputHint: 'Comma-separated integers',
      pseudocode: [
        'dp = [1] * n',
        'for i = 1 to n - 1:',
        '  for j = 0 to i - 1:',
        '    if nums[j] < nums[i]: dp[i] = max(dp[i], dp[j] + 1)',
        'return max(dp)'
      ]
    });
    for (let i = 1; i < nums.length; i++) {
      for (let j = 0; j < i; j++) {
        const inc = nums[j] < nums[i];
        if (inc) dp[i] = Math.max(dp[i], dp[j] + 1);
        tb.addStep({
          activeLine: 4, operation: inc ? 'DP_UPDATE' : 'COMPARE', countComparison: true,
          title: `Compare nums[${j}]=${nums[j]} < nums[${i}]=${nums[i]}`,
          what: inc ? `${nums[j]} < ${nums[i]}: dp[${i}] updated to ${dp[i]}.` : `${nums[j]} >= ${nums[i]}: cannot extend.`,
          changing: `dp[${i}] = ${dp[i]}`,
          why: 'Increasing subsequence requires strictly larger tail.',
          next: 'Check next j or advance i.',
          arrayState: nums, comparingIndices: [j, i], pointerPositions: { j, i },
          variables: { i, j, dp: `[${dp.join(', ')}]`, bestLIS: Math.max(...dp) }
        });
      }
    }
    return tb.build({
      examples: [{ label: '[10,9,2,5,3,7,101,18]', input: '10, 9, 2, 5, 3, 7, 101, 18', expected: '4' }],
      randomGenerator: () => randomIntArray(7, 1, 30).join(', ')
    });
  }

  // 13. Backtracking & Grid Tracer (N-Queens / Subsets Recursion Tree)
  function traceBacktracking(problem, customRaw) {
    const isGrid = problem.visualizationType === 'grid' || problem.id === 'rec_5' || problem.id === 'graph_7';
    if (isGrid) {
      const n = 4;
      const board = Array.from({ length: n }, () => Array(n).fill('.'));
      const tb = new TraceBuilder({
        pattern: 'Backtracking (4-Queens State Space)',
        visualKind: 'grid',
        timeComplexity: 'O(N!)',
        spaceComplexity: 'O(N²)',
        spaceNote: 'Recursion depth N + column/diagonal conflict sets.',
        defaultInput: 'N = 4',
        inputPlaceholder: 'N = 4',
        inputHint: '4x4 N-Queens Board',
        pseudocode: [
          'solve(row):',
          '  if row == N: record solution!',
          '  for col = 0 to N - 1:',
          '    if safe(row, col):',
          '      placeQueen(row, col); solve(row + 1)',
          '      removeQueen(row, col) // BACKTRACK'
        ]
      });
      const cols = new Set(), d1 = new Set(), d2 = new Set();
      let solved = false;
      function solve(r) {
        if (solved) return;
        if (r === n) {
          solved = true;
          tb.addStep({
            activeLine: 2, operation: 'FOUND', recursionDepth: r,
            title: 'Valid 4-Queens Solution Found!',
            what: 'All 4 queens placed with zero row, column, or diagonal conflicts.',
            changing: 'Solution found', why: 'Reached row == N base case.', next: 'Done.',
            gridState: board, variables: { row: r, queensPlaced: 4 }
          });
          return;
        }
        for (let c = 0; c < n && !solved; c++) {
          const safe = !cols.has(c) && !d1.has(r - c) && !d2.has(r + c);
          if (safe) {
            board[r][c] = 'Q';
            cols.add(c); d1.add(r - c); d2.add(r + c);
            tb.addStep({
              activeLine: 5, operation: 'INSERT', countComparison: true, recursionDepth: r + 1,
              title: `Place Queen at (${r}, ${c})`,
              what: `Column ${c} and diagonals are safe. Place Queen and recurse to row ${r + 1}.`,
              changing: `board[${r}][${c}] = 'Q'`, why: 'Explores valid branch.',
              next: `Try placing Queen in row ${r + 1}.`,
              gridState: board, gridActive: [r, c], variables: { row: r, col: c }
            });
            solve(r + 1);
            if (!solved) {
              board[r][c] = '.';
              cols.delete(c); d1.delete(r - c); d2.delete(r + c);
              tb.addStep({
                activeLine: 6, operation: 'BACKTRACK', recursionDepth: r,
                title: `Backtrack: Remove Queen from (${r}, ${c})`,
                what: `No valid placement downstream; remove Queen at (${r}, ${c}).`,
                changing: `board[${r}][${c}] = '.'`, why: 'Undoing choice restores clean state for next column.',
                next: `Try next column in row ${r}.`,
                gridState: board, gridActive: [r, c], variables: { row: r, col: c }
              });
            }
          }
        }
      }
      solve(0);
      return tb.build({ examples: [{ label: '4-Queens', input: 'N = 4', expected: 'Valid 4-Queen Board' }] });
    }

    // Power Set Backtracking Recursion
    const defaultArr = [1, 2, 3];
    const nums = customRaw ? parseIntArray(customRaw, null) : [...defaultArr];
    if (!nums || !nums.length) return { error: 'Enter 2-4 integers like 1, 2, 3' };
    const safeNums = nums.slice(0, 4);
    const tb = new TraceBuilder({
      pattern: 'Backtracking (Pick / Don\'t Pick Recursion)',
      visualKind: 'stack-queue',
      timeComplexity: 'O(N · 2^N)',
      spaceComplexity: 'O(N)',
      spaceNote: 'Recursion call stack + current subset buffer.',
      defaultInput: safeNums.join(', '),
      inputPlaceholder: '1, 2, 3',
      inputHint: 'Up to 4 integers',
      pseudocode: [
        'backtrack(idx, path):',
        '  if idx == n: res.append(copy(path)); return',
        '  path.append(nums[idx]); backtrack(idx + 1, path) // PICK',
        '  path.pop(); backtrack(idx + 1, path) // SKIP'
      ]
    });
    const path = [];
    const results = [];
    function bt(idx, depth) {
      if (idx === safeNums.length) {
        results.push(`[${path.join(',')}]`);
        tb.addStep({
          activeLine: 2, operation: 'FOUND', recursionDepth: depth,
          title: `Record Subset [${path.join(', ')}]`,
          what: `Reached leaf (idx=${idx}); record subset [${path.join(', ')}].`,
          changing: `totalSubsets = ${results.length}`, why: 'All N pick/skip choices made.',
          next: 'Backtrack to explore alternate branch.',
          arrayState: safeNums, stack: path.map(String),
          variables: { idx, path: `[${path.join(', ')}]`, subsets: results.length }
        });
        return;
      }
      path.push(safeNums[idx]);
      tb.addStep({
        activeLine: 3, operation: 'PUSH', recursionDepth: depth + 1,
        title: `Pick ${safeNums[idx]}`,
        what: `Include nums[${idx}] = ${safeNums[idx]} in path.`,
        changing: `path.push(${safeNums[idx]})`, why: 'Explore branch containing this element.',
        next: `Recurse to idx=${idx + 1}.`,
        arrayState: safeNums, activeIndices: [idx], stack: path.map(String),
        variables: { idx, picked: safeNums[idx], path: `[${path.join(', ')}]` }
      });
      bt(idx + 1, depth + 1);
      path.pop();
      tb.addStep({
        activeLine: 4, operation: 'POP', recursionDepth: depth,
        title: `Backtrack & Skip ${safeNums[idx]}`,
        what: `Pop ${safeNums[idx]} from path and explore skip branch.`,
        changing: `path.pop()`, why: 'Explore subsets excluding nums[idx].',
        next: `Recurse to idx=${idx + 1} without ${safeNums[idx]}.`,
        arrayState: safeNums, stack: path.map(String),
        variables: { idx, skipped: safeNums[idx], path: `[${path.join(', ')}]` }
      });
      bt(idx + 1, depth + 1);
    }
    bt(0, 0);
    return tb.build({
      examples: [{ label: '[1,2,3]', input: '1, 2, 3', expected: '8 subsets' }],
      randomGenerator: () => randomIntArray(3, 1, 9).join(', ')
    });
  }

  // 14. Heap (Min-Heap / Max-Heap / Heapify)
  function traceHeap(problem, customRaw) {
    const isMax = problem.title.toLowerCase().includes('max');
    const defaultArr = [10, 4, 15, 20, 1, 8];
    const nums = customRaw ? parseIntArray(customRaw, null) : [...defaultArr];
    if (!nums || !nums.length) return { error: 'Enter valid integers like 10, 4, 15, 20, 1, 8' };
    const heap = [];
    const tb = new TraceBuilder({
      pattern: isMax ? 'Max-Heap Insertion & Sift-Up' : 'Min-Heap Insertion & Sift-Up',
      visualKind: 'heap',
      timeComplexity: 'O(N log N)',
      spaceComplexity: 'O(N)',
      spaceNote: 'Complete binary tree stored compactly in an array.',
      defaultInput: defaultArr.join(', '),
      inputPlaceholder: '10, 4, 15, 20, 1, 8',
      inputHint: 'Comma-separated integers to insert',
      pseudocode: [
        'heap = []',
        'for x in nums:',
        '  heap.append(x); i = len(heap) - 1',
        '  while i > 0 and cmp(heap[i], heap[parent(i)]):',
        '    swap(heap[i], heap[parent(i)]); i = parent(i)'
      ]
    });
    const better = (a, b) => isMax ? a > b : a < b;
    for (const x of nums.slice(0, 11)) {
      heap.push(x);
      let i = heap.length - 1;
      tb.addStep({
        activeLine: 3, operation: 'INSERT', title: `Insert ${x} at Heap Index ${i}`,
        what: `Append ${x} to end of heap array (index ${i}).`,
        changing: `heap[${i}] = ${x}`, why: 'Complete binary tree grows level-by-level left to right.',
        next: i > 0 ? 'Sift up if heap invariant is violated.' : 'Root placed.',
        heapArray: heap, activeIndices: [i], variables: { inserted: x, heapSize: heap.length }
      });
      while (i > 0) {
        const p = Math.floor((i - 1) / 2);
        if (better(heap[i], heap[p])) {
          const tmp = heap[i]; heap[i] = heap[p]; heap[p] = tmp;
          tb.addStep({
            activeLine: 5, operation: 'SWAP', countComparison: true, countSwap: true,
            title: `Sift-Up Swap: ${heap[p]} <-> ${heap[i]}`,
            what: `${heap[p]} violates ${isMax ? 'max' : 'min'}-heap order with parent ${heap[i]}; swap them.`,
            changing: `heap[${i}] <-> heap[${p}]`,
            why: 'Restores parent-child heap invariant upward.',
            next: p > 0 ? 'Check new parent.' : 'Heap property satisfied!',
            heapArray: heap, swappedIndices: [i, p], variables: { childIdx: i, parentIdx: p, top: heap[0] }
          });
          i = p;
        } else {
          tb.addStep({
            activeLine: 4, operation: 'COMPARE', countComparison: true,
            title: `Heap Invariant Satisfied at Index ${i}`,
            what: `${heap[p]} and ${heap[i]} obey ${isMax ? 'max' : 'min'}-heap order.`,
            changing: 'stop sift-up', why: 'No further upward swaps needed.', next: 'Insert next element.',
            heapArray: heap, comparingIndices: [i, p], variables: { top: heap[0] }
          });
          break;
        }
      }
    }
    return tb.build({
      examples: [{ label: '[10,4,15,20,1,8]', input: '10, 4, 15, 20, 1, 8', expected: isMax ? 'Root = 20' : 'Root = 1' }],
      randomGenerator: () => randomIntArray(7, 1, 40).join(', ')
    });
  }

  // 15. HashMap Insertion, Lookup & Collision Chaining
  function traceHashMap(problem, customRaw) {
    const defaultInput = '2, 7, 11, 15, 9 | 9';
    const parsed = parseArrayAndTarget(customRaw || defaultInput, [2, 7, 11, 15, 9], 9);
    if (parsed.error) return { error: parsed.error };
    const { arr, target } = parsed;
    const bucketCount = 5;
    const buckets = Array.from({ length: bucketCount }, () => []);
    const tb = new TraceBuilder({
      pattern: 'HashMap & Collision Chaining',
      visualKind: 'hashmap',
      timeComplexity: 'O(1) avg',
      spaceComplexity: 'O(N)',
      spaceNote: 'Hash table with separate chaining buckets (size 5).',
      defaultInput,
      inputPlaceholder: '2, 7, 11, 15, 9 | 9',
      inputHint: 'Keys to insert | lookup key',
      pseudocode: [
        'buckets = [[] for _ in range(5)]',
        'for i, key in enumerate(nums):',
        '  h = abs(key) % 5',
        '  if (target - key) in table: FOUND!',
        '  buckets[h].append((key, i)) // chain on collision'
      ]
    });

    tb.addStep({
      activeLine: 1, operation: 'INIT', title: 'Initialize 5 Hash Buckets',
      what: `Create empty hash table with ${bucketCount} buckets; hash(k) = |k| % ${bucketCount}.`,
      changing: 'buckets = [[], [], [], [], []]',
      why: 'Separate chaining handles hash collisions cleanly inside each bucket.',
      next: 'Insert keys and check complement lookups.',
      hashBuckets: buckets, arrayState: arr, variables: { bucketCount, target }
    });

    const seen = new Map();
    for (let i = 0; i < arr.length; i++) {
      const k = arr[i];
      const b = Math.abs(k) % bucketCount;
      const comp = target - k;
      const hit = seen.has(comp);
      const hadCollision = buckets[b].length > 0;
      buckets[b].push(`${k}->idx:${i}`);
      seen.set(k, i);
      tb.addStep({
        activeLine: hit ? 4 : 5,
        operation: hit ? 'FOUND' : 'INSERT',
        countComparison: true,
        title: hit ? `Complement ${comp} Found! Pair [${seen.get(comp)}, ${i}]`
          : `Insert ${k} into Bucket ${b}${hadCollision ? ' (Collision Chained!)' : ''}`,
        what: hit
          ? `Lookup(${comp}) hit in O(1)! Pair is [${seen.get(comp)}, ${i}].`
          : `hash(${k}) = ${b}. ${hadCollision ? 'Bucket non-empty -> append to chain.' : 'Store entry in bucket ' + b + '.'}`,
        changing: `bucket[${b}] += ${k}`,
        why: 'HashMap converts linear complement search into O(1) expected lookup.',
        next: hit ? 'Pair found!' : 'Process next element.',
        hashBuckets: buckets, activeBucket: b, arrayState: arr,
        activeIndices: [i], matchedIndices: hit ? [seen.get(comp), i] : [],
        variables: { key: k, bucket: b, complement: comp, collision: hadCollision }
      });
      if (hit) break;
    }

    return tb.build({
      examples: [
        { label: '[2,7,11,15] | 9', input: '2, 7, 11, 15 | 9', expected: 'Found [0,1]' },
        { label: 'With Collisions', input: '3, 8, 13, 4 | 12', expected: 'Bucket 3 chains 3, 8, 13' }
      ],
      randomGenerator: () => `${randomIntArray(5, 1, 20).join(', ')} | 15`
    });
  }

  // 16. Unified Resolver for ALL 140 Problems
  function resolveTrace(problem, customInput) {
    if (!problem) return { error: 'No problem selected.' };
    const id = problem.id || '';
    const title = (problem.title || '').toLowerCase();
    const sec = (problem.section || '').toLowerCase();
    const pats = (problem.patterns || []).join(' ').toLowerCase();

    if (id === 'arr_7' || (title.includes('two sum') && sec === 'arrays-strings')) {
      return linear.traceTwoSum(problem, customInput);
    }
    if (id === 'arr_8' || id === 'dp_15' || title.includes('kadane') || title.includes('maximum subarray')) {
      return linear.traceKadane(problem, customInput);
    }
    if (problem.visualizationType === 'sliding-window' || pats.includes('sliding window')) {
      return linear.traceSlidingWindow(problem, customInput);
    }
    if (sec === 'hashing' || pats.includes('hash')) {
      if (pats.includes('prefix sum')) return linear.tracePrefixSum(problem, customInput);
      return traceHashMap(problem, customInput);
    }
    if (sec === 'linked-lists' || id === 'arr_6') {
      return linear.traceLinkedList(problem, customInput);
    }
    if (sec === 'stack-queue') {
      return linear.traceStackQueue(problem, customInput);
    }
    if (sec === 'trees-bst') {
      return traceTree(problem, customInput);
    }
    if (sec === 'graphs') {
      if (id === 'graph_7') return traceBacktracking(problem, customInput);
      return traceGraph(problem, customInput);
    }
    if (sec === 'heap-priority-queue' || id === 'ss_9' || id === 'gr_8') {
      return traceHeap(problem, customInput);
    }
    if (sec === 'recursion-backtracking') {
      return traceBacktracking(problem, customInput);
    }
    if (sec === 'dynamic-programming') {
      return traceDp(problem, customInput);
    }
    if (sec === 'searching-sorting') {
      if (pats.includes('binary search') || title.includes('binary search') || title.includes('rotated') || title.includes('peak') || title.includes('square root') || title.includes('occurrence')) {
        return linear.traceBinarySearch(problem, customInput);
      }
      return linear.traceSorting(problem, customInput);
    }
    if (sec === 'greedy' || sec === 'arrays-strings') {
      if (title.includes('reverse') || title.includes('zero') || title.includes('duplicate') || title.includes('palindrome')) {
        return linear.traceTwoPointerArray(problem, customInput);
      }
      if (pats.includes('two pointer') || pats.includes('greedy') || pats.includes('prefix')) {
        return linear.traceTwoSum(problem, customInput);
      }
      return linear.traceTwoPointerArray(problem, customInput);
    }

    return {
      unsupported: true,
      message: `No interactive visualizer is configured for "${problem.title}". Check the Solutions or Video Walkthrough tab.`
    };
  }

  root.VisAdvancedTracers = {
    traceTree,
    traceGraph,
    traceDp,
    traceBacktracking,
    traceHeap,
    traceHashMap,
    resolveTrace
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = root.VisAdvancedTracers;
  }
})(typeof window !== 'undefined' ? window : globalThis);

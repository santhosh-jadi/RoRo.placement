// Patterns 6 to 10: Graphs & Optimization Paradigms (Video Featured)

const PATTERNS_6_TO_10 = [
  {
    id: "pattern-6",
    num: "06",
    title: "Depth-First Search (DFS) Pattern",
    videoFeatured: true,
    category: "graphs",
    difficulty: "Medium",
    frequency: "Extremely High (FAANG 98%)",
    tagline: "Exhaustive depth exploration using recursion or explicit LIFO call stack to traverse paths, trees, and connected components.",
    mentalModel: "Think of DFS as exploring a labyrinth: walk down a path as far as possible until you hit a dead end, then backtrack to the most recent fork and explore the next unvisited branch. Because it tracks nodes along the current call stack, DFS requires only O(Height) auxiliary memory, making it ideal for pathfinding, subtree aggregation, and connected components.",
    triggerKeywords: [
      "Find all paths from source to target",
      "Connected components / Count number of islands",
      "Tree traversals (Preorder, Inorder, Postorder, Max Depth)",
      "Detect cycle in directed/undirected graph",
      "Flood fill / Word search in 2D grid"
    ],
    variations: [
      {
        name: "Tree DFS",
        desc: "Traverse left and right subtrees recursively. No visited array needed because trees have no cycles."
      },
      {
        name: "Graph DFS with Visited Set",
        desc: "Maintain `boolean[] visited` or integer state (0=unvisited, 1=visiting, 2=visited) to prevent infinite loops in cyclic graphs."
      },
      {
        name: "Grid DFS (Matrix Flood Fill)",
        desc: "Explore 4 cardinal neighbors `(r ± 1, c)` and `(r, c ± 1)` with boundary checks and in-place visited marking (e.g. mutate '1' to '0')."
      }
    ],
    steps: [
      { title: "Base Case & Boundary Check", desc: "If current node is null, out of grid bounds, or already visited, return immediately." },
      { title: "Mark Visited", desc: "Mark current node as visited: `visited.add(node)` or `grid[r][c] = '0'`." },
      { title: "Process Current State", desc: "Aggregate answers: e.g., compute subtree sum or append node value to path." },
      { title: "Recurse on Neighbors", desc: "Iterate through all adjacent unvisited neighbors and invoke DFS recursively." }
    ],
    asciiDiagram: `
Grid DFS (Number of Islands):
Grid:
  1  1  0  0
  1  0  0  1    Starting at (0, 0):
  0  0  1  1    DFS sinks all connected '1's into '0's!

Step 1: (0, 0) -> (0, 1) -> (1, 0) sink to 0 ==> 1st Island!
Grid becomes:
  0  0  0  0
  0  0  0  1
  0  0  1  1    Continue scan until next '1' at (1, 3)...
`,
    templates: {
      java: `public class DFSTemplate {
    // 1. Grid DFS: Number of Islands
    public int numIslands(char[][] grid) {
        if (grid == null || grid.length == 0) return 0;
        int islands = 0;
        for (int r = 0; r < grid.length; r++) {
            for (int c = 0; c < grid[0].length; c++) {
                if (grid[r][c] == '1') {
                    islands++;
                    dfsSink(grid, r, c); // Sink entire island
                }
            }
        }
        return islands;
    }

    private void dfsSink(char[][] grid, int r, int c) {
        if (r < 0 || r >= grid.length || c < 0 || c >= grid[0].length || grid[r][c] != '1') {
            return;
        }
        grid[r][c] = '0'; // Mark visited in-place
        dfsSink(grid, r + 1, c);
        dfsSink(grid, r - 1, c);
        dfsSink(grid, r, c + 1);
        dfsSink(grid, r, c - 1);
    }
}`,
      cpp: `void dfsSink(vector<vector<char>>& grid, int r, int c) {
    if (r < 0 || r >= grid.size() || c < 0 || c >= grid[0].size() || grid[r][c] != '1') return;
    grid[r][c] = '0';
    dfsSink(grid, r + 1, c);
    dfsSink(grid, r - 1, c);
    dfsSink(grid, r, c + 1);
    dfsSink(grid, r, c - 1);
}`,
      python: `def dfs_sink(grid: list[list[str]], r: int, c: int) -> None:
    if r < 0 or r >= len(grid) or c < 0 or c >= len(grid[0]) or grid[r][c] != '1':
        return
    grid[r][c] = '0'
    for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
        dfs_sink(grid, r + dr, c + dc)`,
      javascript: `function dfsSink(grid, r, c) {
    if (r < 0 || r >= grid.length || c < 0 || c >= grid[0].length || grid[r][c] !== '1') return;
    grid[r][c] = '0';
    dfsSink(grid, r + 1, c);
    dfsSink(grid, r - 1, c);
    dfsSink(grid, r, c + 1);
    dfsSink(grid, r, c - 1);
}`
    },
    dryRun: {
      problem: "DFS on Binary Tree [1, 2, 3] to find Max Depth",
      headers: ["Call Stack", "Current Node", "Left Depth", "Right Depth", "Returned 1 + max(L, R)"],
      rows: [
        ["dfs(Node 1)", "1", "Pending", "Pending", "Waits for children"],
        ["dfs(Node 2)", "2", "dfs(null)=0", "dfs(null)=0", "1 + max(0, 0) = 1"],
        ["dfs(Node 1) resumes", "1", "L = 1", "Pending", "Evaluates right"],
        ["dfs(Node 3)", "3", "dfs(null)=0", "dfs(null)=0", "1 + max(0, 0) = 1"],
        ["dfs(Node 1) completes", "1", "L = 1", "R = 1", "1 + max(1, 1) = 2 (Max Depth)"]
      ]
    },
    complexity: {
      best: "O(V + E)",
      average: "O(V + E)",
      worst: "O(V + E)",
      auxSpace: "O(Height) recursion stack"
    },
    benchmarkProblems: [
      { title: "Number of Islands", id: "graph_7", diff: "medium" },
      { title: "Max Depth of Binary Tree", id: "tree_3", diff: "easy" },
      { title: "Lowest Common Ancestor", id: "tree_9", diff: "medium" },
      { title: "Word Search in Grid", id: "rec_7", diff: "medium" },
      { title: "Binary Tree Maximum Path Sum", id: "tree_6", diff: "hard" }
    ],
    pitfalls: [
      "Stack Overflow Exception: forgetting to mark nodes as visited in cyclic graphs leads to infinite recursion.",
      "Out of bounds: checking `grid[r][c]` before verifying `r >= 0 && r < rows && c >= 0 && c < cols`.",
      "Modifying shared visited sets without backtracking when all distinct paths must be discovered."
    ]
  },
  {
    id: "pattern-7",
    num: "07",
    title: "Breadth-First Search (BFS) Pattern",
    videoFeatured: true,
    category: "graphs",
    difficulty: "Medium",
    frequency: "Extremely High (FAANG 98%)",
    tagline: "Level-by-level queue exploration guaranteeing shortest path in unweighted graphs.",
    mentalModel: "BFS expands outward in concentric rings like ripples on a pond. By processing nodes with a First-In First-Out (FIFO) queue, BFS visits all nodes at distance D before visiting any node at distance D+1. Therefore, the very first time BFS reaches the destination node, the path length is mathematically guaranteed to be the absolute minimum possible.",
    triggerKeywords: [
      "Shortest path in unweighted graph or grid",
      "Level-order traversal of tree / zigzag traversal",
      "Multi-source propagation (e.g., Rotting Oranges, 0-1 Matrix)",
      "Minimum steps or moves to reach target state",
      "Word Ladder (minimum transformations)"
    ],
    variations: [
      {
        name: "Standard Level-Order BFS",
        desc: "Track level boundaries using `int levelSize = queue.size()` to process each generation as a batch."
      },
      {
        name: "Multi-Source BFS",
        desc: "Enqueue ALL simultaneous sources (e.g. all rotten oranges) at time t=0 before starting BFS propagation."
      },
      {
        name: "Bidirectional BFS",
        desc: "Search forward from source and backward from target concurrently; stops when frontiers meet, reducing O(b^d) to O(b^(d/2))."
      }
    ],
    steps: [
      { title: "Initialize Queue & Visited Set", desc: "Create `Queue<Node> queue = new LinkedList<>();` and enqueue starting node(s)." },
      { title: "Mark Starting Nodes Visited", desc: "Mark start nodes visited immediately upon enqueueing to prevent duplicates." },
      { title: "Process Level by Level", desc: "While queue is not empty: capture `levelSize = queue.size()`. Loop through `levelSize` elements." },
      { title: "Expand Neighbors", desc: "For each node dequeued, inspect valid unvisited neighbors, mark them visited, and push to queue." }
    ],
    asciiDiagram: `
BFS Level Propagation (Rotting Oranges):
  Time 0:   R . .       Time 1:   R R .       Time 2:   R R R
            . . .   ==>           R . .   ==>           R R .
            . . .                 . . .                 R . .
  (Queue: [(0,0)])     (Queue: [(0,1), (1,0)])  (Queue: [(0,2), (1,1), (2,0)])

Shortest distance guaranteed because each step increases distance by exactly 1!
`,
    templates: {
      java: `public class BFSTemplate {
    // Multi-Source BFS: Rotting Oranges
    public int orangesRotting(int[][] grid) {
        Queue<int[]> queue = new LinkedList<>();
        int freshCount = 0;
        int rows = grid.length, cols = grid[0].length;

        // 1. Enqueue all initial sources (Rotten = 2)
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (grid[r][c] == 2) queue.offer(new int[]{r, c});
                else if (grid[r][c] == 1) freshCount++;
            }
        }
        if (freshCount == 0) return 0;

        int minutes = 0;
        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};

        // 2. Level-by-level propagation
        while (!queue.isEmpty() && freshCount > 0) {
            int size = queue.size();
            for (int i = 0; i < size; i++) {
                int[] curr = queue.poll();
                for (int[] d : dirs) {
                    int nr = curr[0] + d[0], nc = curr[1] + d[1];
                    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] == 1) {
                        grid[nr][nc] = 2; // Rot the orange
                        freshCount--;
                        queue.offer(new int[]{nr, nc});
                    }
                }
            }
            minutes++;
        }
        return freshCount == 0 ? minutes : -1;
    }
}`,
      cpp: `int orangesRotting(vector<vector<int>>& grid) {
    int rows = grid.size(), cols = grid[0].size(), fresh = 0;
    queue<pair<int, int>> q;
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (grid[r][c] == 2) q.push({r, c});
            else if (grid[r][c] == 1) fresh++;
        }
    }
    if (fresh == 0) return 0;
    int minutes = 0;
    int dirs[4][2] = {{1,0}, {-1,0}, {0,1}, {0,-1}};
    while (!q.empty() && fresh > 0) {
        int sz = q.size();
        while (sz--) {
            auto [r, c] = q.front(); q.pop();
            for (auto& d : dirs) {
                int nr = r + d[0], nc = c + d[1];
                if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] == 1) {
                    grid[nr][nc] = 2;
                    fresh--;
                    q.push({nr, nc});
                }
            }
        }
        minutes++;
    }
    return fresh == 0 ? minutes : -1;
}`,
      python: `def oranges_rotting(grid: list[list[int]]) -> int:
    from collections import deque
    rows, cols = len(grid), len(grid[0])
    queue = deque()
    fresh = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 2: queue.append((r, c))
            elif grid[r][c] == 1: fresh += 1
    if fresh == 0: return 0
    minutes = 0
    while queue and fresh > 0:
        for _ in range(len(queue)):
            r, c = queue.popleft()
            for dr, dc in [(1,0), (-1,0), (0,1), (0,-1)]:
                nr, nc = r + dr, c + dc
                if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                    grid[nr][nc] = 2
                    fresh -= 1
                    queue.append((nr, nc))
        minutes += 1
    return minutes if fresh == 0 else -1`,
      javascript: `function orangesRotting(grid) {
    const queue = [];
    let fresh = 0;
    const rows = grid.length, cols = grid[0].length;
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (grid[r][c] === 2) queue.push([r, c]);
            else if (grid[r][c] === 1) fresh++;
        }
    }
    if (fresh === 0) return 0;
    let minutes = 0;
    const dirs = [[1,0], [-1,0], [0,1], [0,-1]];
    while (queue.length > 0 && fresh > 0) {
        const sz = queue.length;
        for (let i = 0; i < sz; i++) {
            const [r, c] = queue.shift();
            for (const [dr, dc] of dirs) {
                const nr = r + dr, nc = c + dc;
                if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === 1) {
                    grid[nr][nc] = 2;
                    fresh--;
                    queue.push([nr, nc]);
                }
            }
        }
        minutes++;
    }
    return fresh === 0 ? minutes : -1;
}`
    },
    dryRun: {
      problem: "Binary Tree Level Order Traversal: [3, 9, 20, null, null, 15, 7]",
      headers: ["Iteration", "Level Size", "Nodes Dequeued", "Children Enqueued", "Level Output"],
      rows: [
        ["Level 0", "1", "3", "9, 20", "[3]"],
        ["Level 1", "2", "9, 20", "15, 7", "[9, 20]"],
        ["Level 2", "2", "15, 7", "None", "[15, 7]"],
        ["Final Result", "—", "—", "Queue Empty", "[[3], [9, 20], [15, 7]]"]
      ]
    },
    complexity: {
      best: "O(V + E)",
      average: "O(V + E)",
      worst: "O(V + E)",
      auxSpace: "O(Width) queue size (up to O(V/2))"
    },
    benchmarkProblems: [
      { title: "Rotting Oranges", id: "graph_8", diff: "medium" },
      { title: "Level Order Traversal", id: "tree_2", diff: "medium" },
      { title: "Word Ladder", id: "graph_16", diff: "hard" },
      { title: "Zigzag Level Order", id: "tree_10", diff: "medium" },
      { title: "Shortest Path in Binary Matrix", id: "graph_2", diff: "medium" }
    ],
    pitfalls: [
      "Memory limit exceeded: forgetting to mark a node as visited AT THE TIME IT IS PUSHED to the queue (allows redundant duplicates to queue up).",
      "Failing to freeze `queue.size()` before processing a level (the size changes dynamically as children are added).",
      "Attempting to use BFS for shortest path in weighted graphs (requires Dijkstra instead)."
    ]
  },
  {
    id: "pattern-8",
    num: "08",
    title: "Topological Sort Pattern",
    videoFeatured: true,
    category: "graphs",
    difficulty: "Medium",
    frequency: "High (FAANG 88%)",
    tagline: "Linear ordering of vertices in Directed Acyclic Graphs (DAGs) respecting all dependency constraints.",
    mentalModel: "Imagine compiling software packages or choosing college courses: you cannot take Advanced Algorithms before Discrete Math. Topological sorting arranges vertices such that for every directed edge U -> V, vertex U appears before V in the order. If a cycle exists, no valid topological order is possible, making this the gold standard for dependency resolution and cycle detection.",
    triggerKeywords: [
      "Prerequisite courses / Course Schedule",
      "Build order / Task scheduling dependencies",
      "Directed Acyclic Graph (DAG) ordering",
      "Alien Dictionary (determine alphabet order)",
      "Sequence Reconstruction"
    ],
    variations: [
      {
        name: "Kahn's Algorithm (BFS In-Degree)",
        desc: "Compute in-degrees for all nodes. Enqueue all nodes with in-degree == 0. When processing a node, decrement its neighbors' in-degrees. If neighbor reaches 0, enqueue it."
      },
      {
        name: "DFS with 3-State Colors",
        desc: "Track states: 0=unvisited, 1=visiting (on current stack -> cycle!), 2=visited. Add nodes to output list in post-order and reverse."
      }
    ],
    steps: [
      { title: "Build Adjacency List & In-Degree Array", desc: "Construct graph `adj` and fill `int[] inDegree = new int[V]`." },
      { title: "Enqueue Independent Nodes", desc: "Find all vertices with `inDegree[i] == 0` and push them into a queue." },
      { title: "Process Dependencies", desc: "Dequeue node `u`, append to result list, and for each neighbor `v`: decrement `inDegree[v]--`." },
      { title: "Enqueue Newly Freed Nodes", desc: "If `inDegree[v] == 0`, push `v` into the queue." },
      { title: "Cycle Verification", desc: "If total processed nodes < V, a directed cycle exists (impossible to complete all tasks)." }
    ],
    asciiDiagram: `
Kahn's In-Degree BFS Algorithm:
  Course 0 ---> Course 1 ---> Course 3
                   ^
  Course 2 --------|

  In-Degrees: [0: 0, 1: 2, 2: 0, 3: 1]
  Queue init with in-degree 0: [0, 2]

  Step 1: Pop 0 -> Decr neighbor 1: inDegree[1] becomes 1. Order: [0]
  Step 2: Pop 2 -> Decr neighbor 1: inDegree[1] becomes 0! Enqueue 1! Order: [0, 2]
  Step 3: Pop 1 -> Decr neighbor 3: inDegree[3] becomes 0! Enqueue 3! Order: [0, 2, 1]
  Step 4: Pop 3 -> Order: [0, 2, 1, 3] (Valid completion!)
`,
    templates: {
      java: `public class TopoSortTemplate {
    // Kahn's Algorithm: Course Schedule II
    public int[] findOrder(int numCourses, int[][] prerequisites) {
        List<List<Integer>> adj = new ArrayList<>();
        int[] inDegree = new int[numCourses];
        for (int i = 0; i < numCourses; i++) adj.add(new ArrayList<>());

        for (int[] p : prerequisites) {
            adj.get(p[1]).add(p[0]); // p[1] -> p[0]
            inDegree[p[0]]++;
        }

        Queue<Integer> queue = new LinkedList<>();
        for (int i = 0; i < numCourses; i++) {
            if (inDegree[i] == 0) queue.offer(i);
        }

        int[] order = new int[numCourses];
        int count = 0;

        while (!queue.isEmpty()) {
            int curr = queue.poll();
            order[count++] = curr;

            for (int neighbor : adj.get(curr)) {
                if (--inDegree[neighbor] == 0) {
                    queue.offer(neighbor);
                }
            }
        }

        return count == numCourses ? order : new int[0]; // Cycle detected if count < numCourses
    }
}`,
      cpp: `vector<int> findOrder(int numCourses, vector<vector<int>>& prerequisites) {
    vector<vector<int>> adj(numCourses);
    vector<int> inDegree(numCourses, 0);
    for (auto& p : prerequisites) {
        adj[p[1]].push_back(p[0]);
        inDegree[p[0]]++;
    }
    queue<int> q;
    for (int i = 0; i < numCourses; i++) if (inDegree[i] == 0) q.push(i);
    vector<int> order;
    while (!q.empty()) {
        int curr = q.front(); q.pop();
        order.push_back(curr);
        for (int next : adj[curr]) {
            if (--inDegree[next] == 0) q.push(next);
        }
    }
    return (order.size() == numCourses) ? order : vector<int>();
}`,
      python: `def find_order(num_courses: int, prerequisites: list[list[int]]) -> list[int]:
    from collections import deque
    adj = [[] for _ in range(num_courses)]
    in_degree = [0] * num_courses
    for dest, src in prerequisites:
        adj[src].append(dest)
        in_degree[dest] += 1
    queue = deque([i for i in range(num_courses) if in_degree[i] == 0])
    order = []
    while queue:
        curr = queue.popleft()
        order.append(curr)
        for neighbor in adj[curr]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)
    return order if len(order) == num_courses else []`,
      javascript: `function findOrder(numCourses, prerequisites) {
    const adj = Array.from({ length: numCourses }, () => []);
    const inDegree = new Array(numCourses).fill(0);
    for (const [dest, src] of prerequisites) {
        adj[src].push(dest);
        inDegree[dest]++;
    }
    const queue = [];
    for (let i = 0; i < numCourses; i++) if (inDegree[i] === 0) queue.push(i);
    const order = [];
    while (queue.length > 0) {
        const curr = queue.shift();
        order.push(curr);
        for (const next of adj[curr]) {
            if (--inDegree[next] === 0) queue.push(next);
        }
    }
    return order.length === numCourses ? order : [];
}`
    },
    dryRun: {
      problem: "Course Schedule with 2 courses and prerequisites [[1, 0]] (take 0 before 1)",
      headers: ["Step", "In-Degree Map", "Queue", "Node Popped", "Order State"],
      rows: [
        ["0", "Node 0: 0, Node 1: 1", "[0]", "—", "[]"],
        ["1", "Node 0: 0, Node 1: 0 (decremented)", "[1]", "0", "[0]"],
        ["2", "Node 0: 0, Node 1: 0", "[] (Empty)", "1", "[0, 1]"],
        ["Completion", "Total visited = 2 == numCourses", "—", "—", "Valid Schedule: [0, 1]"]
      ]
    },
    complexity: {
      best: "O(V + E)",
      average: "O(V + E)",
      worst: "O(V + E)",
      auxSpace: "O(V + E) for graph adjacency and queue"
    },
    benchmarkProblems: [
      { title: "Topological Sort (Kahn's)", id: "graph_12", diff: "medium" },
      { title: "Course Schedule I & II", id: "graph_13", diff: "medium" },
      { title: "Alien Dictionary", id: "graph_16", diff: "hard" }
    ],
    pitfalls: [
      "Reversing edge direction: accidentally setting edge `destination -> source` instead of `prerequisite -> next_course`.",
      "Not checking for cycles: returning an incomplete order array when graph has cycles (must check `order.size() == V`).",
      "Using topological sort on an undirected graph (it only applies to Directed Acyclic Graphs)."
    ]
  },
  {
    id: "pattern-9",
    num: "09",
    title: "Dynamic Programming Pattern",
    videoFeatured: true,
    category: "dp",
    difficulty: "Hard",
    frequency: "Extremely High (FAANG 98%)",
    tagline: "Break complex recursive problems into overlapping subproblems, caching results to avoid exponential redundant recomputation.",
    mentalModel: "Dynamic Programming is recursion without repetition. If a problem has: 1) Overlapping Subproblems (the same sub-questions are answered repeatedly, e.g. fib(3) in fib(5)), and 2) Optimal Substructure (an optimal overall answer can be built from optimal sub-answers), we can cache intermediate states in a table, turning exponential O(2^N) chaos into polynomial O(N) or O(N*W) efficiency.",
    triggerKeywords: [
      "Find maximum or minimum value / profit / cost",
      "Count total number of ways to reach a target",
      "Is it possible to partition or reach target (True/False)?",
      "Choice at each step: Pick or Skip (0/1 Knapsack)",
      "Sequence alignment (Longest Common Subsequence, Edit Distance)"
    ],
    variations: [
      {
        name: "1D State Array (e.g. Climbing Stairs, House Robber)",
        desc: "State `dp[i]` depends on `dp[i-1]` and `dp[i-2]`. Space can be optimized to O(1) using two rolling variables."
      },
      {
        name: "0/1 Knapsack & Subset Sum",
        desc: "Decision at item `i`: either exclude item (`dp[i-1][w]`) or include item (`dp[i-1][w - wt[i]] + val[i]`). Can be compressed to 1D array traversed backwards."
      },
      {
        name: "2D Grid / String Matching (LCS, Edit Distance)",
        desc: "Matrix `dp[i][j]` matches prefix `s1[0..i]` with `s2[0..j]`. Match: `1 + dp[i-1][j-1]`; Mismatch: `max(dp[i-1][j], dp[i][j-1])`."
      }
    ],
    steps: [
      { title: "Define DP State", desc: "State clarity: `dp[i][w]` represents the max value achievable considering first `i` items with capacity `w`." },
      { title: "Identify Base Cases", desc: "For 0 items or capacity 0: `dp[0][w] = 0; dp[i][0] = 0;`." },
      { title: "Formulate Recurrence Relation", desc: "If `weight[i-1] <= w`: `dp[i][w] = Math.max(dp[i-1][w], val[i-1] + dp[i-1][w - weight[i-1]])`. Else: `dp[i-1][w]`." },
      { title: "Determine Traversal Order", desc: "Iterate items `i = 1..N`, weights `w = 1..W` ensuring previous subproblems are computed before needed." },
      { title: "Space Optimization", desc: "Observe if current row only needs previous row; reduce 2D table to 1D." }
    ],
    asciiDiagram: `
0/1 Knapsack Recurrence Table:
Items: (weight=2, val=3), (weight=3, val=4), (weight=4, val=5) | Capacity = 5

Table dp[i][w]:
          w=0   w=1   w=2   w=3   w=4   w=5
  item 0:   0     0     0     0     0     0
  item 1:   0     0     3     3     3     3
  item 2:   0     0     3     4     4     7  <-- (3 + 4 = 7 at cap 5!)
  item 3:   0     0     3     4     5     7

Max value for Capacity 5 = 7 (Items 1 & 2)!
`,
    templates: {
      java: `public class DynamicProgrammingTemplate {
    // 1. 0/1 Knapsack (Space Optimized 1D Array)
    public int knapsack01(int[] weights, int[] values, int capacity) {
        int[] dp = new int[capacity + 1];
        for (int i = 0; i < weights.length; i++) {
            // Traverse BACKWARDS so previous items aren't overwritten for current item
            for (int w = capacity; w >= weights[i]; w--) {
                dp[w] = Math.max(dp[w], values[i] + dp[w - weights[i]]);
            }
        }
        return dp[capacity];
    }

    // 2. Longest Common Subsequence (LCS)
    public int longestCommonSubsequence(String s1, String s2) {
        int m = s1.length(), n = s2.length();
        int[][] dp = new int[m + 1][n + 1];

        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (s1.charAt(i - 1) == s2.charAt(j - 1)) {
                    dp[i][j] = 1 + dp[i - 1][j - 1];
                } else {
                    dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
                }
            }
        }
        return dp[m][n];
    }
}`,
      cpp: `int knapsack01(vector<int>& weights, vector<int>& values, int capacity) {
    vector<int> dp(capacity + 1, 0);
    for (int i = 0; i < weights.size(); i++) {
        for (int w = capacity; w >= weights[i]; w--) {
            dp[w] = max(dp[w], values[i] + dp[w - weights[i]]);
        }
    }
    return dp[capacity];
}`,
      python: `def knapsack01(weights: list[int], values: list[int], capacity: int) -> int:
    dp = [0] * (capacity + 1)
    for w_item, v_item in zip(weights, values):
        for w in range(capacity, w_item - 1, -1):
            dp[w] = max(dp[w], v_item + dp[w - w_item])
    return dp[capacity]`,
      javascript: `function knapsack01(weights, values, capacity) {
    const dp = new Array(capacity + 1).fill(0);
    for (let i = 0; i < weights.length; i++) {
        for (let w = capacity; w >= weights[i]; w--) {
            dp[w] = Math.max(dp[w], values[i] + dp[w - weights[i]]);
        }
    }
    return dp[capacity];
}`
    },
    dryRun: {
      problem: "Coin Change (Min coins for target 6 with coins [1, 3, 4])",
      headers: ["Target Amount", "Coin 1", "Coin 3", "Coin 4", "Optimal dp[amount]"],
      rows: [
        ["0", "0", "0", "0", "0"],
        ["1", "1 (1)", "INF", "INF", "1"],
        ["2", "1+1=2", "INF", "INF", "2"],
        ["3", "1+2=3", "1 (3)", "INF", "1"],
        ["4", "1+1=2", "1+1=2", "1 (4)", "1"],
        ["5", "1+1=2", "1+2=3", "1+1=2", "2"],
        ["6", "1+2=3", "1+1=2 (3+3)", "1+2=3", "2 coins (3 + 3)"]
      ]
    },
    complexity: {
      best: "O(N * W)",
      average: "O(N * W)",
      worst: "O(N * W)",
      auxSpace: "O(W) with 1D optimization"
    },
    benchmarkProblems: [
      { title: "0/1 Knapsack Problem", id: "dp_4", diff: "medium" },
      { title: "Coin Change", id: "dp_6", diff: "medium" },
      { title: "Longest Common Subsequence", id: "dp_9", diff: "medium" },
      { title: "Longest Increasing Subsequence", id: "dp_10", diff: "medium" },
      { title: "Edit Distance", id: "dp_11", diff: "hard" }
    ],
    pitfalls: [
      "Traversing forward instead of backward in 1D 0/1 Knapsack (forward traversal turns it into Unbounded Knapsack where items can be reused infinitely).",
      "Off-by-one errors mapping string 1-indexed DP table to 0-indexed string characters `s.charAt(i - 1)`.",
      "Integer overflow: initializing unused states with `Integer.MAX_VALUE` and adding 1 (overflows to negative; use `1e9` or `Integer.MAX_VALUE / 2`)."
    ]
  },
  {
    id: "pattern-10",
    num: "10",
    title: "Greedy Algorithms Pattern",
    videoFeatured: true,
    category: "greedy",
    difficulty: "Medium",
    frequency: "High (FAANG 90%)",
    tagline: "Make locally optimal choices at each decision stage to arrive at the globally optimal solution.",
    mentalModel: "Unlike Dynamic Programming which considers all historical subproblems before choosing, a Greedy algorithm makes the single best choice right NOW without ever reconsidering. Greedy works when the problem satisfies the Greedy Choice Property: a global optimum can be reached by selecting local optimums, and optimal substructure holds.",
    triggerKeywords: [
      "Activity selection / Maximum non-overlapping intervals",
      "Fractional Knapsack",
      "Minimum platforms required for train schedules",
      "Gas station circular tour",
      "Jump Game (can reach last index)"
    ],
    variations: [
      {
        name: "Interval Greedy (Activity Selection)",
        desc: "Always sort intervals by END TIME. Greedily pick the activity that finishes earliest to leave maximum time for subsequent tasks."
      },
      {
        name: "Ratio-Based Greedy (Fractional Knapsack)",
        desc: "Sort items by value-to-weight ratio `val / weight` in descending order. Take full items, then take fraction of last."
      },
      {
        name: "Reachability Horizon Greedy (Jump Game)",
        desc: "Maintain `maxReach`. At index `i`, if `i > maxReach`, cannot advance. Else `maxReach = max(maxReach, i + nums[i])`."
      }
    ],
    steps: [
      { title: "Formulate Greedy Criterion", desc: "Identify what to optimize locally: e.g. earliest end time, maximum ratio, or maximum reachable boundary." },
      { title: "Sort Inputs", desc: "Sort the collection based on the greedy criterion in O(N log N)." },
      { title: "Iterate and Commit", desc: "Scan linearly: if current item is compatible with previous commitments, include it and update state." },
      { title: "No Backtracking Needed", desc: "Never revise past decisions; continue forward monotonically." }
    ],
    asciiDiagram: `
Earliest Finish Time Greedy (Activity Selection):
Activities: A [1-3], B [2-5], C [4-7], D [6-9]
Sorted by END time:
  A: [ 1 ---- 3 ]  <-- Pick A (finishes at 3)
  B:    [ 2 ------ 5 ] (starts at 2 < 3 ==> CONFLICT, SKIP!)
  C:          [ 4 ---- 7 ]  <-- Pick C (starts at 4 >= 3, finishes at 7)
  D:                [ 6 ---- 9 ] (starts at 6 < 7 ==> CONFLICT, SKIP!)

Max non-overlapping activities = 2 (A, C)!
`,
    templates: {
      java: `public class GreedyTemplate {
    // 1. Jump Game I: Can Reach Last Index
    public boolean canJump(int[] nums) {
        int maxReach = 0;
        for (int i = 0; i < nums.length; i++) {
            if (i > maxReach) return false; // Trapped!
            maxReach = Math.max(maxReach, i + nums[i]);
            if (maxReach >= nums.length - 1) return true;
        }
        return true;
    }

    // 2. Activity Selection (Max Non-Overlapping Intervals)
    public int eraseOverlapIntervals(int[][] intervals) {
        if (intervals.length == 0) return 0;
        // Greedily sort by END time
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[1], b[1]));

        int count = 0;
        int prevEnd = intervals[0][1];

        for (int i = 1; i < intervals.length; i++) {
            if (intervals[i][0] < prevEnd) {
                count++; // Overlap detected, greedily remove interval with later end
            } else {
                prevEnd = intervals[i][1];
            }
        }
        return count;
    }
}`,
      cpp: `bool canJump(vector<int>& nums) {
    int maxReach = 0;
    for (int i = 0; i < nums.size(); i++) {
        if (i > maxReach) return false;
        maxReach = max(maxReach, i + nums[i]);
        if (maxReach >= (int)nums.size() - 1) return true;
    }
    return true;
}`,
      python: `def can_jump(nums: list[int]) -> bool:
    max_reach = 0
    for i, jump in enumerate(nums):
        if i > max_reach:
            return False
        max_reach = max(max_reach, i + jump)
        if max_reach >= len(nums) - 1:
            return True
    return True`,
      javascript: `function canJump(nums) {
    let maxReach = 0;
    for (let i = 0; i < nums.length; i++) {
        if (i > maxReach) return false;
        maxReach = Math.max(maxReach, i + nums[i]);
        if (maxReach >= nums.length - 1) return true;
    }
    return true;
}`
    },
    dryRun: {
      problem: "Jump Game on nums = [2, 3, 1, 1, 4]",
      headers: ["Index i", "Nums[i]", "Can Reach Index?", "New maxReach = max(curr, i + nums[i])", "Result"],
      rows: [
        ["0", "2", "0 <= 0 (Yes)", "max(0, 0 + 2) = 2", "Can reach up to idx 2"],
        ["1", "3", "1 <= 2 (Yes)", "max(2, 1 + 3) = 4", "Can reach up to idx 4 (Target reached!)"],
        ["Final", "—", "—", "—", "Returns TRUE in linear O(N) time!"]
      ]
    },
    complexity: {
      best: "O(N)",
      average: "O(N log N) with sort",
      worst: "O(N log N)",
      auxSpace: "O(1) in-place"
    },
    benchmarkProblems: [
      { title: "Jump Game I & II", id: "gr_5", diff: "medium" },
      { title: "Gas Station", id: "gr_4", diff: "medium" },
      { title: "Activity Selection Problem", id: "gr_1", diff: "easy" },
      { title: "Fractional Knapsack", id: "gr_2", diff: "medium" },
      { title: "Assign Cookies", id: "gr_6", diff: "easy" }
    ],
    pitfalls: [
      "Applying greedy when the greedy choice property does NOT hold (e.g., 0/1 Knapsack where fractional items aren't allowed; greedy fails and DP is required).",
      "Sorting intervals by start time instead of end time for activity selection (sorting by start time yields suboptimal choices).",
      "Failing to prove correctness: in technical interviews, you must often justify why a local greedy choice leads to the global optimum."
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { PATTERNS_6_TO_10 };
}

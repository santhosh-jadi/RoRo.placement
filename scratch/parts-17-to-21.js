// ==========================================================================
// DSA Study Guide - Parts 17 to 21
// ==========================================================================

const parts17to21 = [
  {
    partNumber: '17',
    id: 'part-17',
    title: 'Graphs: BFS, DFS, Cycle Detection & Topological Sort',
    badgeClass: 'badge-purple',
    badgeText: 'Network Topology',
    definition: 'A Graph G = (V, E) is a non-linear data structure comprising vertices (nodes) and edges (connections). Graphs can be directed/undirected, cyclic/acyclic, and weighted/unweighted. Traversals explore networks via Breadth-First Search (level-by-level queue) or Depth-First Search (deep dive stack).',
    whyNeeded: 'Models complex interconnected systems: social networks (friend recommendations), internet routing protocols, dependency resolution (npm, build systems), and game state navigation.',
    terminology: 'Adjacency List (List<List<Integer>> memory efficient O(V + E)), Adjacency Matrix (int[V][V] O(1) edge check), In-Degree (incoming edges), Topological Sort (linear ordering of DAG vertices such that for every u -> v, u appears before v), Kahn\'s Algorithm (BFS-based in-degree topological sort).',
    asciiTitle: 'GRAPH ADJACENCY LIST & KAHN’S TOPO SORT (DAG)',
    asciiArt: `
  Directed Acyclic Graph (DAG) & Topological Ordering:
       [ 5 ] ──────► [ 0 ] ◄────── [ 4 ]
         │                           │
         ▼                           ▼
       [ 2 ] ──────► [ 3 ] ──────► [ 1 ]

  In-Degree Table:
    Vertex:    0   1   2   3   4   5
    In-Degree: 2   2   1   1   0   0
                               ▲   ▲
                               Start with In-Degree 0 vertices (4, 5)!

  Kahn's BFS Queue Progression:
    Step 1: Queue = [ 4, 5 ]
    Step 2: Pop 4 -> In-degree of 0 drops to 1, in-degree of 1 drops to 1
    Step 3: Pop 5 -> In-degree of 0 drops to 0 (Enqueue 0!), in-degree of 2 drops to 0 (Enqueue 2!)
    Topological Order: 4 -> 5 -> 2 -> 0 -> 3 -> 1`,
    operations: {
      before: `
Cycle Detection in Directed Graph via 3 Colors:
  Color State:
    0 = WHITE (Unvisited)
    1 = GRAY  (Currently on recursion stack)
    2 = BLACK (Fully processed)`,
      beforeDesc: 'Before step: Vertices tracked with three distinct processing states.',
      after: `
Back-Edge Detection:
  DFS visits node u -> neighbor v has Color 1 (GRAY)!
  GRAY indicates node v is an ancestor currently on the active stack!
  Back-Edge found ==> CYCLE DETECTED!
  Complexity: O(V + E) Time and O(V) Space`,
      afterDesc: 'After step: Back-edge to an active ancestor confirms presence of a directed cycle.'
    },
    pseudocode: `// Kahn's Algorithm for Topological Sort & Cycle Detection (DAG)
function kahnTopoSort(numCourses, prerequisites):
    adj = array of lists, inDegree = array of size V
    for [u, v] in prerequisites:
        adj[v].add(u)
        inDegree[u]++
    queue = empty Queue
    for i = 0 to V-1:
        if inDegree[i] == 0: queue.offer(i)
    count = 0
    while not queue.isEmpty():
        curr = queue.poll()
        count++
        for neighbor in adj[curr]:
            inDegree[neighbor]--
            if inDegree[neighbor] == 0: queue.offer(neighbor)
    return count == V // True if DAG (no cycle)`,
    javaCode: `import java.util.ArrayList;
import java.util.LinkedList;
import java.util.List;
import java.util.Queue;

public class GraphMastery {
    // 1. Course Schedule I (LeetCode 207 - Cycle Detection via Kahn's Algorithm)
    public boolean canFinish(int numCourses, int[][] prerequisites) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < numCourses; i++) adj.add(new ArrayList<>());
        int[] inDegree = new int[numCourses];

        for (int[] pre : prerequisites) {
            adj.get(pre[1]).add(pre[0]);
            inDegree[pre[0]]++;
        }

        Queue<Integer> queue = new LinkedList<>();
        for (int i = 0; i < numCourses; i++) {
            if (inDegree[i] == 0) queue.offer(i);
        }

        int processed = 0;
        while (!queue.isEmpty()) {
            int curr = queue.poll();
            processed++;
            for (int next : adj.get(curr)) {
                if (--inDegree[next] == 0) {
                    queue.offer(next);
                }
            }
        }
        return processed == numCourses;
    }

    // 2. Number of Connected Components / Islands (LeetCode 200 - BFS)
    public int numIslands(char[][] grid) {
        if (grid == null || grid.length == 0) return 0;
        int rows = grid.length, cols = grid[0].length, count = 0;

        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (grid[r][c] == '1') {
                    count++;
                    dfsSink(grid, r, c, rows, cols);
                }
            }
        }
        return count;
    }

    private void dfsSink(char[][] grid, int r, int c, int rows, int cols) {
        if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] != '1') return;
        grid[r][c] = '0'; // Mutate in-place to avoid extra visited matrix
        dfsSink(grid, r + 1, c, rows, cols);
        dfsSink(grid, r - 1, c, rows, cols);
        dfsSink(grid, r, c + 1, rows, cols);
        dfsSink(grid, r, c - 1, rows, cols);
    }
}`,
    dryRun: {
      headers: ['Step', 'Popped Course', 'Processed Count', 'Decremented In-Degrees', 'Queue State'],
      rows: [
        ['Init', '-', '0', 'Course 0: in=1, Course 1: in=1', 'Queue: [ 2, 3 ]'],
        ['1', 'Course 2', '1', 'Course 0 in-degree -> 0', 'Queue: [ 3, 0 ]'],
        ['2', 'Course 3', '2', 'Course 1 in-degree -> 0', 'Queue: [ 0, 1 ]'],
        ['3', 'Course 0', '3', 'No downstream', 'Queue: [ 1 ]'],
        ['4', 'Course 1', '4', 'No downstream', 'Queue: [ ] (Terminates, all 4 taken!)']
      ]
    },
    complexities: {
      best: 'O(V + E) BFS / DFS scan',
      avg: 'O(V + E) Linear Graph',
      worst: 'O(V + E) Complete Graph',
      space: 'O(V) Visited & Queue storage'
    },
    pitfalls: [
      'Representing sparse graphs as an Adjacency Matrix: int[100000][100000] allocates 40 GB of RAM and crashes with OutOfMemoryError. Always use Adjacency List for sparse graphs (E << V^2).',
      'Using undirected cycle detection for directed graphs: Checking visited[neighbor] && neighbor != parent ONLY works for undirected graphs. Directed graphs require recursion stack tracking (3 colors: white/gray/black).',
      'Missing disconnected graph components: Standard BFS/DFS from vertex 0 misses disconnected islands. Always wrap traversal in an outer loop for (int i = 0; i < V; i++) if (!visited[i]).'
    ],
    exam: {
      twoMark: {
        q: 'What is a Directed Acyclic Graph (DAG) and which operation is exclusively defined on it?',
        a: 'A DAG is a directed graph containing no directed cycles. Topological Sort (linear ordering of vertices) is exclusively defined on DAGs.'
      },
      fiveMark: {
        q: 'Explain how to verify if a graph is Bipartite (2-colorable) using BFS.',
        a: 'A graph is Bipartite iff its vertices can be partitioned into two independent sets such that every edge connects vertices from opposing sets (equivalently, contains NO odd-length cycles). Algorithm: Initialize color array with -1 (uncolored). For each component, pick unvisited node, color it 0, and push to BFS queue. While queue not empty, poll u; for every neighbor v: if v is uncolored, assign color[v] = 1 - color[u] and enqueue. If color[v] == color[u], a monochromatic edge exists -> graph is NOT bipartite. Runs in O(V + E) time.'
      },
      tenMark: {
        q: 'Differentiate between BFS and DFS. Formulate Kahn’s Algorithm for Topological Sort and prove how it detects cycles in directed graphs.',
        a: 'BFS traverses level-by-level using a FIFO Queue, finding the shortest path in unweighted graphs. DFS explores deeply down each path using a LIFO Stack or recursion. Kahn\'s Algorithm computes the in-degree of all V vertices. All vertices with in-degree 0 are enrolled in a Queue. While Queue is not empty, poll vertex u, add u to topological order, and for each directed edge (u, v), decrement inDegree[v]. If inDegree[v] reaches 0, enqueue v. Cycle Detection Proof: In a directed graph with a cycle, every vertex in the cycle has an in-degree of at least 1 (from its cycle predecessor). Thus, none of the cycle vertices can ever have in-degree 0. The queue will become empty before processing all vertices. If the count of processed vertices < V, a cycle exists. Time Complexity: O(V + E); Auxiliary Space: O(V).'
      }
    },
    interview: {
      q1: 'How do you clone an undirected graph containing cycles with deep copies of all nodes?',
      a1: 'Use a HashMap<Node, Node> to map original nodes to their cloned copies and run BFS or DFS. For each visited node, if not in map, instantiate clone and put in map. For each neighbor, recursively clone and attach to clone.neighbors list. The map acts as both visited set and node registry in O(V + E) time.'
    ,
      q2: 'What is Tarjan\'s or Kosaraju\'s algorithm used for?',
      a2: 'Used to find all Strongly Connected Components (SCCs) in a directed graph in O(V + E) time. Kosaraju uses two DFS passes (original DFS with completion stack + transposed graph DFS). Tarjan uses a single DFS pass tracking discovery times and lowest reachable links (low-link values).'
    },
    revision: [
      'Adjacency List takes O(V + E) space; Adjacency Matrix takes O(V^2).',
      'BFS uses Queue (shortest path in unweighted graphs); DFS uses Stack.',
      'Kahn\'s Topo-Sort: If processed count < V, a cycle exists.',
      'Bipartite graph has no odd-length cycles; verified via 2-coloring in O(V + E).'
    ]
  },
  {
    partNumber: '18',
    id: 'part-18',
    title: 'Shortest Path (Dijkstra, Bellman-Ford, Floyd-Warshall) & MST (Kruskal, Prim)',
    badgeClass: 'badge-info',
    badgeText: 'Graph Optimization',
    definition: 'Shortest Path algorithms find the path of minimum edge-weight sum between nodes. Minimum Spanning Tree (MST) algorithms find a subset of edges that connects all vertices together without cycles while minimizing total edge weight.',
    whyNeeded: 'Underlies GPS navigation systems (Google Maps routing), network packet routing protocols (OSPF, BGP), circuit board wiring, telecommunications infrastructure, and currency arbitrage detection.',
    terminology: 'Relaxation (updating dist[v] = min(dist[v], dist[u] + weight(u, v))), Dijkstra (greedy single-source, non-negative weights), Bellman-Ford (dynamic programming, handles negative weights & detects negative cycles), Floyd-Warshall (all-pairs O(V^3) DP), Kruskal\'s (greedy edge selection via DSU), Prim\'s (greedy vertex growth via PriorityQueue).',
    asciiTitle: 'SHORTEST PATH RELAXATION & MST COMPARISON',
    asciiArt: `
  Edge Relaxation Triangle Inequality:
           [ u ] ──────────────► [ v ]
             │      w(u, v)        ▲
    dist[u]  │                     │ dist[v]
             ▼                     │
           [ S ] (Source) ─────────┘
    If dist[u] + w(u, v) < dist[v]:
       dist[v] = dist[u] + w(u, v)  <-- Shorter route discovered!

  Algorithm Suitability Decision Matrix:
  ┌─────────────────┬──────────────────────┬─────────────┬───────────────────────────┐
  │ Algorithm       │ Use Case             │ Time Comp   │ Constraints / Features    │
  ├─────────────────┼──────────────────────┼─────────────┼───────────────────────────┤
  │ Dijkstra        │ Single-source SP     │ O(E log V)  │ Non-negative weights only │
  │ Bellman-Ford    │ Single-source SP     │ O(V * E)    │ Negative weights & cycles │
  │ Floyd-Warshall  │ All-pairs SP         │ O(V^3)      │ Dense graphs / matrices   │
  │ Kruskal's       │ MST                  │ O(E log E)  │ Sparse graphs + DSU       │
  │ Prim's          │ MST                  │ O(E log V)  │ Dense graphs + Min-Heap   │
  └─────────────────┴──────────────────────┴─────────────┴───────────────────────────┘`,
    operations: {
      before: `
Dijkstra Priority Queue State:
  Current Distances: dist[A]=0, dist[B]=10, dist[C]=INF
  Min-Heap: [ (Node A, dist 0) ]`,
      beforeDesc: 'Before relaxation: Distance to C is infinity; B has initial tentative distance 10.',
      after: `
Relaxation from Node A:
  Edge A -> C (weight 3): dist[C] becomes 0 + 3 = 3 < INF!
  Edge A -> B (weight 5): dist[B] updated from 10 to 5!
  Min-Heap offers: (C, 3) and (B, 5)
  O(E log V) Total Time!`,
      afterDesc: 'After relaxation: Neighbors updated with shorter paths and queued in priority order.'
    },
    pseudocode: `// Dijkstra's Algorithm with Min-Heap
function dijkstra(source, V, adj):
    dist = array of size V filled with INF
    dist[source] = 0
    pq = Min-PriorityQueue ordered by distance
    pq.offer((source, 0))
    while not pq.isEmpty():
        (u, d) = pq.poll()
        if d > dist[u]: continue // Skip stale entries
        for (v, weight) in adj[u]:
            if dist[u] + weight < dist[v]:
                dist[v] = dist[u] + weight
                pq.offer((v, dist[v]))
    return dist`,
    javaCode: `import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.List;
import java.util.PriorityQueue;

public class ShortestPathMastery {
    // 1. Dijkstra's Algorithm - Single Source Shortest Path: O(E log V)
    static class Edge {
        int to, weight;
        Edge(int to, int weight) { this.to = to; this.weight = weight; }
    }

    public static int[] dijkstra(int V, List<List<Edge>> adj, int src) {
        int[] dist = new int[V];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[src] = 0;

        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[1]));
        pq.offer(new int[]{src, 0});

        while (!pq.isEmpty()) {
            int[] curr = pq.poll();
            int u = curr[0], d = curr[1];
            if (d > dist[u]) continue;

            for (Edge edge : adj.get(u)) {
                if (dist[u] + edge.weight < dist[edge.to]) {
                    dist[edge.to] = dist[u] + edge.weight;
                    pq.offer(new int[]{edge.to, dist[edge.to]});
                }
            }
        }
        return dist;
    }

    // 2. Bellman-Ford Algorithm - Negative Weight Cycle Detection: O(V * E)
    public static boolean bellmanFord(int V, int[][] edges, int src, int[] dist) {
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[src] = 0;

        // Relax all edges V - 1 times
        for (int i = 1; i <= V - 1; i++) {
            for (int[] edge : edges) {
                int u = edge[0], v = edge[1], w = edge[2];
                if (dist[u] != Integer.MAX_VALUE && dist[u] + w < dist[v]) {
                    dist[v] = dist[u] + w;
                }
            }
        }

        // V-th iteration: Check for negative weight cycles
        for (int[] edge : edges) {
            int u = edge[0], v = edge[1], w = edge[2];
            if (dist[u] != Integer.MAX_VALUE && dist[u] + w < dist[v]) {
                return true; // Negative cycle detected!
            }
        }
        return false;
    }
}`,
    dryRun: {
      headers: ['Iteration', 'Edge Relaxed (u -> v, w)', 'dist[u] + w', 'dist[v] Before', 'dist[v] After'],
      rows: [
        ['Init', '-', '-', 'dist[0]=0', 'All other dist = INF'],
        ['1', '0 -> 1 (w=4)', '0 + 4 = 4', 'INF', '4'],
        ['1', '0 -> 2 (w=2)', '0 + 2 = 2', 'INF', '2'],
        ['1', '2 -> 1 (w=1)', '2 + 1 = 3', '4', '3 (Relaxed!)'],
        ['1', '1 -> 3 (w=5)', '3 + 5 = 8', 'INF', '8'],
        ['2', 'No changes', '-', '-', 'Algorithm terminates (Distances converged)']
      ]
    },
    complexities: {
      best: 'O(E log V) Dijkstra / Prim',
      avg: 'O(E log E) Kruskal MST',
      worst: 'O(V^3) Floyd-Warshall All-Pairs',
      space: 'O(V) Distances / O(V^2) Matrix'
    },
    pitfalls: [
      'Applying Dijkstra to graphs with negative weights: Dijkstra assumes visited vertices have finalized shortest distances. Negative edges violate this greedy assumption, leading to incorrect distances or infinite loops.',
      'Failing to skip stale PQ entries in Dijkstra: Without if (d > dist[u]) continue, outdated distance entries in the PriorityQueue waste O(E log V) re-evaluations.',
      'Integer overflow in distance relaxation: If dist[u] is Integer.MAX_VALUE, adding edge.weight causes signed 32-bit integer overflow into negative values. Guard with if (dist[u] != Integer.MAX_VALUE).'
    ],
    exam: {
      twoMark: {
        q: 'Why does Dijkstra’s algorithm fail in graphs with negative weight edges?',
        a: 'Dijkstra uses a greedy strategy, marking a node\'s shortest distance finalized once polled from the priority queue. A subsequent negative edge could offer a shorter path to an already finalized node, invalidating its greedy invariant.'
      },
      fiveMark: {
        q: 'Explain Floyd-Warshall All-Pairs Shortest Path algorithm and state its recurrence relation.',
        a: 'Floyd-Warshall is a dynamic programming algorithm that finds shortest paths between all pairs of vertices in O(V^3) time. Let dp[k][i][j] be the shortest path from vertex i to j using intermediate vertices from {0..k}. Recurrence: dp[i][j] = min(dp[i][j], dp[i][k] + dp[k][j]). Can be optimized to 2D space matrix in-place.'
      },
      tenMark: {
        q: 'Explain Kruskal\'s algorithm for finding the Minimum Spanning Tree. Detail Disjoint Set Union (DSU) with Path Compression and Union by Rank, and analyze complexity.',
        a: 'Kruskal\'s is a greedy MST algorithm: 1) Sort all E edges in non-decreasing order of weight in O(E log E) time. 2) Initialize a DSU with V disjoint sets. 3) Iterate through sorted edges: for edge (u, v) with weight w, check if find(u) != find(v) (prevents cycles). If in different sets, union(u, v), add edge to MST, and increment edge count. 4) Terminate when V - 1 edges are included. DSU Path Compression sets parent[i] = find(parent[i]) during traversal. Union by Rank attaches the shorter tree under the taller tree, keeping tree height <= O(log V). With both optimizations, DSU operations take near-constant O(α(V)) time (Inverse Ackermann function). Total Time: O(E log E) for sorting edges + O(E * α(V)) for union-find = O(E log E). Auxiliary Space: O(V) for DSU parent and rank arrays.'
      }
    },
    interview: {
      q1: 'How do you detect a negative weight cycle in a financial currency graph (Arbitrage)?',
      a1: 'Convert exchange rates into negative logarithms: weight = -log(exchange_rate). A product of rates > 1.0 becomes a sum of negative weights < 0. Run Bellman-Ford for V iterations; if any edge relaxes on the V-th iteration, a negative cycle exists, indicating risk-free arbitrage.'
    ,
      q2: 'When would you prefer Prim’s algorithm over Kruskal’s algorithm for MST?',
      a2: 'Kruskal\'s runs in O(E log E), making it superior for sparse graphs where E << V^2. Prim\'s implemented with an adjacency matrix runs in O(V^2) (or O(E + V log V) with Fibonacci Heap), making it faster for dense graphs where E ≈ V^2.'
    },
    revision: [
      'Dijkstra: Single-source, non-negative edges, O(E log V) time.',
      'Bellman-Ford: Handles negative edges, detects negative cycles in O(V * E).',
      'Floyd-Warshall: All-pairs shortest path in O(V^3) time and O(V^2) space.',
      'Kruskal\'s: Greedy edge sort + DSU for MST in O(E log E) time.'
    ]
  },
  {
    partNumber: '19',
    id: 'part-19',
    title: 'Dynamic Programming: 1D, 2D, Knapsack, LCS & LIS',
    badgeClass: 'badge-purple',
    badgeText: 'Optimization Core',
    definition: 'Dynamic Programming (DP) is an algorithmic optimization paradigm that solves complex problems by breaking them down into simpler, overlapping subproblems exhibiting optimal substructure, caching subproblem solutions to ensure each is evaluated only once.',
    whyNeeded: 'Transforms intractable exponential O(2^N) brute-force recursive algorithms into polynomial time (O(N), O(N^2), O(N * W)), solving knapsack, string editing, financial portfolio management, and sequence alignment.',
    terminology: 'Overlapping Subproblems (subproblems recomputed multiple times), Optimal Substructure (optimal global solution composed of optimal solutions to subproblems), Memoization (top-down recursion + lookup cache), Tabulation (bottom-up iterative table construction), State Transition Equation (recurrence relation).',
    asciiTitle: 'DP OVERLAPPING SUBPROBLEM CACHING & 0/1 KNAPSACK MATRIX',
    asciiArt: `
  Overlapping Subproblems in Fibonacci(5):
                         fib(5)
                       /        \\
                 fib(4)          fib(3)  <-- Duplicate!
                /      \\        /      \\
            fib(3)    fib(2)  fib(2)   fib(1) <-- Duplicate!
           /     \\
        fib(2)   fib(1)
  Without DP: O(2^N) calls! With Memoization/Tabulation: O(N) linear time!

  0/1 Knapsack Tabulation Grid (Weights = [1, 3, 4], Values = [15, 20, 30], W = 4):
  dp[i][w] = Max profit considering first i items with capacity w:
    Item \\ Cap    w=0    w=1    w=2    w=3    w=4
    i=0 (None)     0      0      0      0      0
    i=1 (wt 1)     0     15     15     15     15
    i=2 (wt 3)     0     15     15     20     35   <-- 15 + 20 = 35!
    i=3 (wt 4)     0     15     15     20     35`,
    operations: {
      before: `
State Before Tabulation (0/1 Knapsack):
  Recurrence:
    dp[i][w] = max(
      dp[i-1][w],                         // EXCLUDE item i
      val[i-1] + dp[i-1][w - wt[i-1]]     // INCLUDE item i (if w >= wt[i-1])
    )`,
      beforeDesc: 'Before step: Choice is made between including or excluding current item at capacity w.',
      after: `
Space Optimization from 2D to 1D Array:
  Notice dp[i][w] ONLY depends on the previous row dp[i-1]!
  Roll down to single 1D array: dp[w]
  Iterate capacity w from W BACKWARDS down to wt[i]!
  Space reduced from O(N * W) to O(W)!`,
      afterDesc: 'After optimization: Reverse iteration protects previous row values from premature overwriting.'
    },
    pseudocode: `// 0/1 Knapsack Space-Optimized 1D Tabulation
function knapsack(W, weights, values, n):
    dp = array of size W + 1 filled with 0
    for i = 0 to n - 1:
        // Backwards iteration prevents reusing same item multiple times!
        for w = W down to weights[i]:
            dp[w] = max(dp[w], values[i] + dp[w - weights[i]])
    return dp[W]`,
    javaCode: `import java.util.Arrays;

public class DPMastery {
    // 1. Longest Common Subsequence (LeetCode 1143) - O(M * N)
    public int longestCommonSubsequence(String text1, String text2) {
        int m = text1.length(), n = text2.length();
        int[][] dp = new int[m + 1][n + 1];

        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (text1.charAt(i - 1) == text2.charAt(j - 1)) {
                    dp[i][j] = 1 + dp[i - 1][j - 1];
                } else {
                    dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
                }
            }
        }
        return dp[m][n];
    }

    // 2. Longest Increasing Subsequence (LeetCode 300) - O(N log N) Binary Search DP
    public int lengthOfLIS(int[] nums) {
        int[] tails = new int[nums.length];
        int size = 0;

        for (int x : nums) {
            int i = 0, j = size;
            while (i < j) {
                int mid = (i + j) / 2;
                if (tails[mid] < x) i = mid + 1;
                else j = mid;
            }
            tails[i] = x;
            if (i == size) size++;
        }
        return size;
    }

    // 3. Coin Change (LeetCode 322 - Unbounded Knapsack)
    public int coinChange(int[] coins, int amount) {
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, amount + 1);
        dp[0] = 0;

        for (int coin : coins) {
            for (int i = coin; i <= amount; i++) {
                dp[i] = Math.min(dp[i], 1 + dp[i - coin]);
            }
        }
        return dp[amount] > amount ? -1 : dp[amount];
    }
}`,
    dryRun: {
      headers: ['Coin', 'Target Amount i', 'dp[i] Before', '1 + dp[i - coin]', 'dp[i] Updated'],
      rows: [
        ['Init', '0', '0', '-', '0'],
        ['Coin 1', '1', 'INF', '1 + dp[0] = 1', '1'],
        ['Coin 1', '2', 'INF', '1 + dp[1] = 2', '2'],
        ['Coin 2', '2', '2', '1 + dp[0] = 1', '1 (Overridden with min!)'],
        ['Coin 5', '5', 'INF', '1 + dp[0] = 1', '1']
      ]
    },
    complexities: {
      best: 'O(N) 1D DP',
      avg: 'O(M * N) 2D Grid DP',
      worst: 'O(N^3) Matrix Chain Multiplication',
      space: 'O(1) Rolling Array to O(N) Tabulation'
    },
    pitfalls: [
      'Forward iteration in 0/1 Knapsack 1D space optimization: Iterating forward w = wt to W allows the same item to be included multiple times, turning 0/1 Knapsack into Unbounded Knapsack. Always iterate backwards for 0/1 Knapsack.',
      'Integer overflow on Math.min with infinity: Initializing dp array with Integer.MAX_VALUE causes 1 + dp[i - coin] to wrap around to -2147483648. Use amount + 1 or guard against Integer.MAX_VALUE.',
      'Unordered subproblem states: Tabulation requires computing base cases and dependent smaller states before larger states; iterating out of order reads uninitialized zeros.'
    ],
    exam: {
      twoMark: {
        q: 'State the two essential properties a problem must possess for Dynamic Programming to be applicable.',
        a: '1) Optimal Substructure: An optimal solution to the problem contains within it optimal solutions to subproblems. 2) Overlapping Subproblems: A recursive algorithm revisits the same subproblems repeatedly rather than generating new subproblems.'
      },
      fiveMark: {
        q: 'Differentiate between Top-Down Memoization and Bottom-Up Tabulation.',
        a: 'Top-Down Memoization begins with the original problem, recurses downwards into subproblems, and caches calculated results in a table/hashmap; easy to write, only computes needed subproblems, but incurs recursion call stack overhead. Bottom-Up Tabulation begins at the smallest base cases, iteratively fills a DP table in topological order without recursion, is faster, and allows space optimization by discarding unneeded earlier rows.'
      },
      tenMark: {
        q: 'Solve the Longest Common Subsequence (LCS) problem for strings X = "ABCBDAB" and Y = "BDCAB". Formulate recurrence, construct the DP table, trace the solution, and analyze complexity.',
        a: 'Recurrence: If X[i-1] == Y[j-1]: dp[i][j] = 1 + dp[i-1][j-1]. Else: dp[i][j] = max(dp[i-1][j], dp[i][j-1]). Base case: dp[0][j] = 0, dp[i][0] = 0. DP matrix of size 8x6 is constructed. At X[6]=\'A\', Y[3]=\'A\', matches build length. Tracing backwards from dp[7][5] following matching characters yields LCS = "BCAB" (or "BDAB") with length 4. Time Complexity: O(M * N) where M=7, N=5. Space Complexity: O(M * N), optimizable to O(min(M, N)) space using two rows.'
      }
    },
    interview: {
      q1: 'How can the Longest Increasing Subsequence (LIS) be solved in O(N log N) using Patience Sorting / Binary Search?',
      a1: 'Maintain an array tails[] where tails[i] stores the smallest tail element of all increasing subsequences of length i + 1. For each number x in nums: binary search in tails for the first element >= x. If found at index idx, replace tails[idx] = x. If not found, append x to tails and increment length. Length of tails is the LIS length in O(N log N) time.'
    ,
      q2: 'How do you solve the Egg Dropping puzzle with K eggs and N floors?',
      a2: 'Let dp[m][k] be the maximum floors we can test with m moves and k eggs. Recurrence: dp[m][k] = dp[m - 1][k - 1] (egg breaks) + dp[m - 1][k] (egg survives) + 1. Increment moves m until dp[m][K] >= N. Solves the puzzle in O(K log N) or O(K * N) time.'
    },
    revision: [
      'Memoization = Top-Down recursion + cache; Tabulation = Bottom-Up iterative table.',
      '0/1 Knapsack 1D space: Iterate capacity backwards from W to wt[i].',
      'Unbounded Knapsack: Iterate capacity forwards from wt[i] to W.',
      'LIS runs in O(N log N) via Binary Search on tails array.'
    ]
  },
  {
    partNumber: '20',
    id: 'part-20',
    title: 'Greedy Algorithms & Bit Manipulation Magic',
    badgeClass: 'badge-success',
    badgeText: 'Algorithmic Optimization',
    definition: 'Greedy Algorithms construct a solution through a sequence of steps, making the locally optimal choice at each stage with the hope of finding a global optimum. Bit Manipulation operates directly on binary bit representations of integers using low-level bitwise CPU logic gates.',
    whyNeeded: 'Greedy algorithms offer lightning-fast O(N log N) or O(N) execution for scheduling and compression. Bit manipulation provides blazing fast O(1) state transitions, powerset generation, and hardware-level arithmetic tricks.',
    terminology: 'Greedy Choice Property (globally optimal solution reached via locally optimal decisions), Huffman Coding (prefix-free variable length data compression), Bitwise AND (&), OR (|), XOR (^), NOT (~), Left Shift (<< equivalent to *2^k), Right Shift (>> equivalent to /2^k), Bitmask (integer representing subset membership).',
    asciiTitle: 'INTERVAL SCHEDULING GREEDY & BITWISE OPERATOR LOGIC',
    asciiArt: `
  Interval Scheduling Greedy Strategy:
    Sort intervals by FINISH TIME (earliest deadline first):
    Interval A: [ 1 ──────── 3 ]  <-- Selected!
    Interval B:     [ 2 ──────── 5 ]  (Overlaps with A -> Rejected!)
    Interval C:              [ 4 ────── 6 ] <-- Selected!
    Interval D:                    [ 5 ──────── 8 ] (Overlaps with C -> Rejected!)
    Greedy choice of earliest finish time leaves maximal room for remaining intervals!

  Essential Bit Manipulation Truth Table:
  ┌───┬───┬───────┬──────┬───────┬──────────────────────────────────────────────┐
  │ A │ B │ A & B │ A | B│ A ^ B │ Key Bit Tricks                               │
  ├───┼───┼───────┼──────┼───────┼──────────────────────────────────────────────┤
  │ 0 │ 0 │   0   │  0   │   0   │ • Check Power of 2: (x > 0) && (x & (x-1))==0│
  │ 0 │ 1 │   0   │  1   │   1   │ • Clear Lowest Set Bit: x & (x - 1)          │
  │ 1 │ 0 │   0   │  1   │   1   │ • Extract Lowest Set Bit: x & (-x)           │
  │ 1 │ 1 │   1   │  1   │   0   │ • XOR with self is 0: x ^ x = 0              │
  └───┴───┴───────┴──────┴───────┴──────────────────────────────────────────────┘`,
    operations: {
      before: `
Clearing Lowest Set Bit via x & (x - 1):
  Let x = 12  (Binary: 1 1 0 0)
  x - 1 = 11  (Binary: 1 0 1 1)`,
      beforeDesc: 'Before operation: Lowest set bit is at position 2 (value 4).',
      after: `
Bitwise AND:
    1 1 0 0  (12)
  & 1 0 1 1  (11)
  ─────────
    1 0 0 0  (8)
  Lowest set bit successfully cleared in a single CPU cycle!`,
      afterDesc: 'After operation: Exactly one set bit removed; repeats Kernighan\'s set bit count in O(set bits).'
    },
    pseudocode: `// Brian Kernighan's Algorithm: Count Set Bits (Hamming Weight)
function countSetBits(n):
    count = 0
    while n != 0:
        n = n & (n - 1) // Clears lowest set bit!
        count++
    return count`,
    javaCode: `import java.util.Arrays;
import java.util.Comparator;

public class GreedyBitMastery {
    // 1. Non-overlapping Intervals (LeetCode 435 - Greedy Earliest Finish)
    public int eraseOverlapIntervals(int[][] intervals) {
        if (intervals.length == 0) return 0;
        // Sort by end time ascending
        Arrays.sort(intervals, Comparator.comparingInt(a -> a[1]));

        int count = 0, lastEnd = intervals[0][1];
        for (int i = 1; i < intervals.length; i++) {
            if (intervals[i][0] < lastEnd) {
                count++; // Overlap detected, remove current interval
            } else {
                lastEnd = intervals[i][1]; // Accept interval
            }
        }
        return count;
    }

    // 2. Single Number (LeetCode 136 - Bit Manipulation XOR)
    public int singleNumber(int[] nums) {
        int xor = 0;
        for (int num : nums) {
            xor ^= num; // x ^ x = 0, x ^ 0 = x
        }
        return xor;
    }

    // 3. Subsets Generation via Bitmask: O(N * 2^N)
    public static void printAllSubsets(int[] arr) {
        int n = arr.length, totalSubsets = 1 << n; // 2^n
        for (int mask = 0; mask < totalSubsets; mask++) {
            System.out.print("{ ");
            for (int i = 0; i < n; i++) {
                if ((mask & (1 << i)) != 0) {
                    System.out.print(arr[i] + " ");
                }
            }
            System.out.println("}");
        }
    }
}`,
    dryRun: {
      headers: ['Mask (Binary)', 'Bit 0 (arr[0]=1)', 'Bit 1 (arr[1]=2)', 'Generated Subset'],
      rows: [
        ['00', '0 (Exclude)', '0 (Exclude)', '{ }'],
        ['01', '1 (Include)', '0 (Exclude)', '{ 1 }'],
        ['10', '0 (Exclude)', '1 (Include)', '{ 2 }'],
        ['11', '1 (Include)', '1 (Include)', '{ 1, 2 }']
      ]
    },
    complexities: {
      best: 'O(1) Bitwise operations',
      avg: 'O(N log N) Greedy interval sorting',
      worst: 'O(N log N) PriorityQueue Huffman',
      space: 'O(1) Auxiliary Space'
    },
    pitfalls: [
      'Bitwise operator precedence: In Java, == has higher operator precedence than &! Writing if (n & 1 == 0) is parsed as if (n & (1 == 0)) which causes a compilation error. Always wrap in parentheses: if ((n & 1) == 0).',
      'Signed integer right shift: >> performs arithmetic right shift (preserves sign bit, filling with 1s for negative numbers). >>> performs logical unsigned right shift (fills with 0s).',
      'Assuming Greedy works for 0/1 Knapsack: The greedy choice of highest value-to-weight ratio FAILS for 0/1 Knapsack because items cannot be broken into fractions. Only Fractional Knapsack can be solved greedily.'
    ],
    exam: {
      twoMark: {
        q: 'Write a one-line expression in Java to check if an integer N is a power of 2.',
        a: 'return (n > 0) && ((n & (n - 1)) == 0);'
      },
      fiveMark: {
        q: 'Explain Huffman Coding and construct a prefix-free code for characters with given frequencies: A: 45, B: 13, C: 12, D: 16, E: 9, F: 5.',
        a: 'Huffman Coding is a greedy data compression algorithm that assigns variable-length binary codes to characters based on frequency (frequent characters receive shorter bit sequences; prefix-free ensures no code is a prefix of another). Algorithm: Insert all character nodes into a Min-Heap. Repeatedly extract two nodes with smallest frequencies (F:5, E:9 -> parent 14; C:12, B:13 -> parent 25; D:16, 14 -> parent 30; 25, 30 -> parent 55; A:45, 55 -> root 100). Assign 0 to left edges and 1 to right edges. Frequent character A receives 1-bit code ("0"), while rare character F receives 4-bit code ("1100").'
      },
      tenMark: {
        q: 'Explain the Activity Selection / Interval Scheduling problem. Prove why sorting by finish time guarantees an optimal greedy choice.',
        a: 'Given N activities with start times S[i] and finish times F[i], select the maximum number of mutually compatible non-overlapping activities. Greedy Algorithm: 1) Sort activities in increasing order of finish time F[i]. 2) Select the first activity. 3) For remaining activities, select if S[i] >= F[last_selected]. Proof of Optimality (Greedy Stays Ahead): Let greedy schedule be G = {g1, g2, ..., gk} and an optimal schedule be O = {o1, o2, ..., om}. By induction, we show F(gi) <= F(oi) for all i. Base case: g1 has the earliest finish time among all activities by construction, so F(g1) <= F(o1). Induction step: Assume F(gr) <= F(or). The next optimal activity o_{r+1} starts after o_r finishes (S(o_{r+1}) >= F(or) >= F(gr)). Thus o_{r+1} is compatible with gr and was available for greedy to choose. Because greedy selects the activity with earliest finish time among all compatible choices, F(g_{r+1}) <= F(o_{r+1}). Since greedy always finishes no later than optimal at every step k, it leaves at least as much room for future activities. Hence greedy can never finish with fewer activities than optimal (k = m). Complexity: O(N log N) for sorting, O(N) scan, O(1) space.'
      }
    },
    interview: {
      q1: 'In an array where every number appears three times except one number that appears once, how do you find the unique number in O(N) time and O(1) space?',
      a1: 'Count the sum of bits at each bit position 0..31 across all numbers. For any bit position, if the sum of bits is not divisible by 3 (sum % 3 != 0), that bit belongs to the unique number. Accumulate these bits into the result integer in O(32 * N) = O(N) time and O(1) space.'
    ,
      q2: 'What is the Two-City Scheduling problem and how is it solved greedily?',
      a2: 'Given 2N people where flying person i to city A costs cost[i][0] and city B costs cost[i][1], send exactly N people to each city at minimum total cost. Greedily sort people by the refund/difference (cost[i][0] - cost[i][1]). Send the first N people with the largest savings to city A, and the remaining N people to city B in O(N log N) time.'
    },
    revision: [
      'Interval scheduling: Always sort by finish/end time.',
      'x & (x - 1) clears the lowest set bit; (x & -x) isolates it.',
      'x ^ x = 0 and x ^ 0 = x solves single number detection in O(N).',
      'Wrap bitwise checks in parentheses: if ((n & 1) == 0).'
    ]
  },
  {
    partNumber: '21',
    id: 'part-21',
    title: 'Disjoint Set Union (DSU) & Advanced Structures (Segment Trees, Fenwick)',
    badgeClass: 'badge-purple',
    badgeText: 'Advanced Structures',
    definition: 'Disjoint Set Union (Union-Find) maintains a partition of a set into disjoint subsets supporting near-constant time union and find operations. Segment Trees and Fenwick Trees (Binary Indexed Trees) are advanced tree structures supporting O(log N) dynamic range queries (sum, min, max) and point/range updates.',
    whyNeeded: 'Crucial for network connectivity, Kruskal\'s MST, dynamic component counting, and processing millions of range queries with real-time updates in competitive programming and financial ledger audits.',
    terminology: 'Path Compression (pointing traversed nodes directly to root), Union by Rank/Size (attaching smaller tree under larger tree), Inverse Ackermann Function (α(N) <= 4 for all practical universe sizes), Segment Tree (full binary tree over array intervals), Fenwick Tree / BIT (compact array tree using lowest set bit LSB).',
    asciiTitle: 'DSU PATH COMPRESSION & SEGMENT TREE CANOPY',
    asciiArt: `
  DSU Path Compression Transformation:
  Before find(4):                       After find(4) with Path Compression:
          [ 0 ] (Root)                                 [ 0 ] (Root)
            │                                      /   │   \\   \\
          [ 1 ]                                  [ 1 ][ 2 ][ 3 ][ 4 ]
            │                         All nodes point directly to root!
          [ 2 ]                       Subsequent find(4) runs in O(1)!
            │
          [ 3 ]
            │
          [ 4 ]

  Segment Tree Canopy over Array [ 1, 3, 5, 7 ] (Range Sum):
                         [ 0..3: Sum 16 ]
                        /                \\
             [ 0..1: Sum 4 ]          [ 2..3: Sum 12 ]
             /            \\           /              \\
        [0..0: 1]      [1..1: 3]   [2..2: 5]        [3..3: 7]
  Query Sum(1, 2): Combines [1..1: 3] + [2..2: 5] = 8 in O(log N)!`,
    operations: {
      before: `
Union Operation between elements 3 and 7:
  root1 = find(3) = 1 (Rank = 2)
  root2 = find(7) = 5 (Rank = 1)`,
      beforeDesc: 'Before union: Two disjoint trees have independent roots with differing ranks.',
      after: `
After Union by Rank:
  Rank(root1) > Rank(root2) (2 > 1)
  parent[root2] = root1 (Attach tree 5 under root 1)
  Ranks remain unchanged! Maximum tree height strictly bounded!
  Time Complexity: O(α(N)) ≈ O(1) Amortized!`,
      afterDesc: 'After union: Smaller tree grafted under larger tree without increasing maximum tree depth.'
    },
    pseudocode: `// Disjoint Set Union with Path Compression & Union by Rank
class DSU:
    parent = array of size N (parent[i] = i)
    rank = array of size N filled with 0

    function find(i):
        if parent[i] == i: return i
        parent[i] = find(parent[i]) // PATH COMPRESSION
        return parent[i]

    function union(i, j):
        rootI = find(i)
        rootJ = find(j)
        if rootI != rootJ:
            if rank[rootI] < rank[rootJ]: parent[rootI] = rootJ
            else if rank[rootI] > rank[rootJ]: parent[rootJ] = rootI
            else:
                parent[rootJ] = rootI
                rank[rootI]++
            return true
        return false // Already in same set (Cycle!)`,
    javaCode: `public class AdvancedStructuresMastery {
    // 1. High-Performance Disjoint Set Union (DSU) Template
    static class DSU {
        private final int[] parent, rank;
        private int count;

        public DSU(int n) {
            this.parent = new int[n];
            this.rank = new int[n];
            this.count = n;
            for (int i = 0; i < n; i++) parent[i] = i;
        }

        public int find(int i) {
            if (parent[i] == i) return i;
            return parent[i] = find(parent[i]); // Path compression
        }

        public boolean union(int i, int j) {
            int rootI = find(i), rootJ = find(j);
            if (rootI == rootJ) return false; // Cycle detected

            if (rank[rootI] < rank[rootJ]) parent[rootI] = rootJ;
            else if (rank[rootI] > rank[rootJ]) parent[rootJ] = rootI;
            else {
                parent[rootJ] = rootI;
                rank[rootI]++;
            }
            count--;
            return true;
        }

        public int getCount() { return count; }
    }

    // 2. Fenwick Tree (Binary Indexed Tree) - O(log N) Prefix Sum & Update
    static class FenwickTree {
        private final int[] tree;
        private final int n;

        public FenwickTree(int n) {
            this.n = n;
            this.tree = new int[n + 1];
        }

        public void update(int i, int delta) {
            for (; i <= n; i += (i & -i)) tree[i] += delta;
        }

        public int query(int i) {
            int sum = 0;
            for (; i > 0; i -= (i & -i)) sum += tree[i];
            return sum;
        }

        public int rangeSum(int l, int r) {
            return query(r) - query(l - 1);
        }
    }
}`,
    dryRun: {
      headers: ['Operation', 'Node i', 'Node j', 'Connected?', 'Component Count Remaining'],
      rows: [
        ['Init (N=4)', '-', '-', '-', '4 components: {0}, {1}, {2}, {3}'],
        ['union(0, 1)', '0', '1', 'Merged {0, 1}', '3 components'],
        ['union(2, 3)', '2', '3', 'Merged {2, 3}', '2 components'],
        ['union(1, 2)', '1', '2', 'Merged {0, 1, 2, 3}', '1 component'],
        ['union(0, 3)', '0', '3', 'find(0)==find(3)==0 -> Cycle!', '1 component (Ignored)']
      ]
    },
    complexities: {
      best: 'O(α(N)) DSU Find/Union',
      avg: 'O(log N) Segment Tree / Fenwick Query',
      worst: 'O(N) Segment Tree Tree Allocation',
      space: 'O(N) DSU / O(4N) Segment Tree'
    },
    pitfalls: [
      'Forgetting 1-based indexing in Fenwick Trees: The LSB bitwise trick (i += i & -i) operates strictly on positive non-zero integers; calling it with index 0 triggers an infinite loop! Always use 1-based indexing for Fenwick Trees.',
      'Allocating insufficient Segment Tree size: A Segment Tree over N elements requires an array of size 4 * N. Allocating 2 * N causes ArrayIndexOutOfBoundsException.',
      'Omitting path compression: Running DSU without path compression allows sets to degenerate into linear linked lists of height N, degrading find operations to O(N).'
    ],
    exam: {
      twoMark: {
        q: 'What is the time complexity of DSU operations when both Path Compression and Union by Rank are utilized?',
        a: 'The amortized time complexity per operation is O(α(N)), where α is the Inverse Ackermann function. For all practical inputs (N <= 10^80), α(N) <= 4, which is effectively O(1) constant time.'
      },
      fiveMark: {
        q: 'Explain the Binary Indexed Tree (Fenwick Tree) and how (i & -i) navigates parent and child indices.',
        a: 'A Fenwick Tree stores partial prefix sums in an array of size N+1. The expression (i & -i) isolates the lowest set bit (LSB) of integer i. In query(i): subtracting the LSB (i -= i & -i) moves to the predecessor responsible for the remaining cumulative sum range. In update(i, delta): adding the LSB (i += i & -i) propagates the delta upwards to all parent intervals responsible for covering index i. Both operations run in O(log N) time with O(N) space.'
      },
      tenMark: {
        q: 'Construct a Segment Tree for range minimum queries (RMQ) on arr = [2, 5, 1, 4, 9, 3]. Write recursive build, query, and update algorithms with full complexity derivations.',
        a: 'A Segment Tree is a full binary tree where each node stores the minimum of an array range [L..R]. Tree array size is 4*N. Build: Recursively divide [L..R] at mid = (L+R)/2; tree[node] = min(build(2*node, L, mid), build(2*node+1, mid+1, R)). Build takes O(N) time because total tree nodes = 2*2^ceil(log2 N) - 1 < 4N. Query(ql, qr): 1) If [L..R] completely inside [ql, qr], return tree[node]. 2) If disjoint, return INF. 3) If partial overlap, return min(query(left_child), query(right_child)). At most 4 nodes are visited per tree level, guaranteeing O(log N) query time. Point Update(idx, val): Navigate down to leaf [idx..idx] in O(log N), update leaf, and recalculate parent minimums on recursion return. Overall Space: O(4N) = O(N).'
      }
    },
    interview: {
      q1: 'How do you detect cycles in an undirected graph during edge addition using DSU?',
      a1: 'Initialize DSU with V nodes. For each edge (u, v): check if find(u) == find(v). If true, both vertices already belong to the same connected component, meaning the current edge forms a CYCLE! If false, call union(u, v). Runs in near O(E) time.'
    ,
      q2: 'What is Lazy Propagation in Segment Trees and why is it needed?',
      a2: 'When updating a range [L..R], updating every leaf individually takes O(N log N). Lazy Propagation postpones updates to descendants by storing the pending increment in a lazy[] tree node and only pushing updates down when that child node is queried. Reduces range update complexity from O(N) to O(log N).'
    },
    revision: [
      'DSU with path compression + union by rank runs in O(α(N)) ≈ O(1) amortized.',
      'Fenwick Tree (BIT) uses 1-based indexing and (i & -i) for O(log N) sum & update.',
      'Segment Tree requires 4*N size and supports range queries + updates in O(log N).',
      'Cycle in undirected graph: if find(u) == find(v), edge (u, v) is a cycle.'
    ]
  }
];

module.exports = { parts17to21 };

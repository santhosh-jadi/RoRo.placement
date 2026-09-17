const fs = require('fs');
const path = require('path');

const GRAPH_PROBLEMS = [
  {
    id: "graph_1",
    section: "graphs",
    order: 1,
    title: "Graph Representation (Adjacency Matrix & Adjacency List)",
    difficulty: "Easy",
    priority: "★★★",
    patterns: ["Graph Representation", "Adjacency Matrix", "Adjacency List"],
    companies: ["Amazon", "Microsoft", "Flipkart", "TCS"],
    leetcodeUrl: "https://practice.geeksforgeeks.org/problems/print-adjacency-list-1587115620/1",
    videoUrl: "https://www.youtube.com/watch?v=3oI-34aPMWM",
    visualizationType: "graph",
    description: "Given the number of vertices `V` and a list of undirected edges `edges`, construct both an Adjacency Matrix and an Adjacency List representation of the graph. Explain time and space complexity trade-offs between Matrix and List.",
    examples: [
      {
        input: "V = 4, edges = [[0, 1], [0, 2], [1, 2], [2, 3]]",
        output: "Adj List: 0->[1,2], 1->[0,2], 2->[0,1,3], 3->[2]",
        explanation: "Vertices connected by edges are listed adjacent to each vertex."
      },
      {
        input: "V = 3, edges = [[0, 1], [1, 2]]",
        output: "Adj List: 0->[1], 1->[0,2], 2->[1]",
        explanation: "Simple line path graph with 3 vertices."
      }
    ],
    bruteForce: {
      approach: "Adjacency Matrix of size V x V. Edge lookup is O(1), but memory is O(V^2), wasting space for sparse graphs.",
      timeComplexity: "O(V^2) space, O(1) query",
      spaceComplexity: "O(V^2)"
    },
    optimized: {
      approach: "Adjacency List: array/vector of lists. Only stores existing edges. Space is optimal O(V + 2E) for undirected graphs.",
      timeComplexity: "O(V + E) building time",
      spaceComplexity: "O(V + E)"
    },
    solutions: {
      cpp: `vector<vector<int>> printGraph(int V, vector<pair<int,int>>& edges) {
    vector<vector<int>> adj(V);
    for (auto& e : edges) {
        adj[e.first].push_back(e.second);
        adj[e.second].push_back(e.first);
    }
    return adj;
}`,
      java: `public List<List<Integer>> printGraph(int V, int[][] edges) {
    List<List<Integer>> adj = new ArrayList<>();
    for (int i = 0; i < V; i++) adj.add(new ArrayList<>());
    for (int[] e : edges) {
        adj.get(e[0]).add(e[1]);
        adj.get(e[1]).add(e[0]);
    }
    return adj;
}`,
      python: `def build_graph(V, edges):
    adj = {i: [] for i in range(V)}
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    return adj`,
      javascript: `function buildGraph(V, edges) {
    const adj = Array.from({ length: V }, () => []);
    for (const [u, v] of edges) {
        adj[u].push(v);
        adj[v].push(u);
    }
    return adj;
}`
    },
    notes: "Adjacency Matrix is best for dense graphs where E ≈ V^2. Adjacency List is far superior for sparse graphs where E << V^2."
  },
  {
    id: "graph_2",
    section: "graphs",
    order: 2,
    title: "Breadth First Search (BFS) Traversal",
    difficulty: "Easy",
    priority: "★★★",
    patterns: ["BFS", "Queue", "Level-Order"],
    companies: ["Amazon", "Microsoft", "Google", "Meta", "Samsung"],
    leetcodeUrl: "https://practice.geeksforgeeks.org/problems/bfs-traversal-of-graph/1",
    videoUrl: "https://www.youtube.com/watch?v=-tgVpUgsQ5A",
    visualizationType: "graph",
    description: "Given a connected undirected graph represented by an adjacency list `adj`, perform a Breadth First Search (BFS) starting from vertex 0 and return the sequence of visited vertices.",
    examples: [
      {
        input: "V = 5, adj = [[1,2,3], [0], [0,4], [0], [2]]",
        output: "[0, 1, 2, 3, 4]",
        explanation: "Level 0: [0]. Level 1: [1, 2, 3]. Level 2: [4]."
      },
      {
        input: "V = 4, adj = [[1,2], [0,2], [0,1,3], [2]]",
        output: "[0, 1, 2, 3]",
        explanation: "Start at 0, explore neighbors 1 and 2, then neighbor 3."
      }
    ],
    bruteForce: {
      approach: "Standard BFS explores neighbors level by level using a FIFO Queue.",
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V)"
    },
    optimized: {
      approach: "Use a Queue and boolean `visited` array. Mark start vertex as visited and push to queue. Pop front, record in result, and push all unvisited neighbors.",
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V)"
    },
    solutions: {
      cpp: `vector<int> bfsOfGraph(int V, vector<int> adj[]) {
    vector<int> bfs;
    vector<bool> vis(V, false);
    queue<int> q;
    q.push(0);
    vis[0] = true;
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        bfs.push_back(u);
        for (int v : adj[u]) {
            if (!vis[v]) {
                vis[v] = true;
                q.push(v);
            }
        }
    }
    return bfs;
}`,
      java: `public ArrayList<Integer> bfsOfGraph(int V, ArrayList<ArrayList<Integer>> adj) {
    ArrayList<Integer> bfs = new ArrayList<>();
    boolean[] vis = new boolean[V];
    Queue<Integer> q = new LinkedList<>();
    q.add(0);
    vis[0] = true;
    while (!q.isEmpty()) {
        int u = q.poll();
        bfs.add(u);
        for (int v : adj.get(u)) {
            if (!vis[v]) {
                vis[v] = true;
                q.add(v);
            }
        }
    }
    return bfs;
}`,
      python: `from collections import deque

def bfsOfGraph(V, adj):
    bfs = []
    vis = [False] * V
    q = deque([0])
    vis[0] = True
    while q:
        u = q.popleft()
        bfs.append(u)
        for v in adj[u]:
            if not vis[v]:
                vis[v] = True
                q.append(v)
    return bfs`,
      javascript: `function bfsOfGraph(V, adj) {
    const bfs = [];
    const vis = new Array(V).fill(false);
    const q = [0];
    vis[0] = true;
    let head = 0;
    while (head < q.length) {
        const u = q[head++];
        bfs.push(u);
        for (const v of adj[u]) {
            if (!vis[v]) {
                vis[v] = true;
                q.push(v);
            }
        }
    }
    return bfs;
}`
    },
    notes: "BFS always finds the shortest path in terms of edge count in unweighted graphs!"
  },
  {
    id: "graph_3",
    section: "graphs",
    order: 3,
    title: "Depth First Search (DFS) Traversal",
    difficulty: "Easy",
    priority: "★★★",
    patterns: ["DFS", "Recursion", "Call Stack"],
    companies: ["Amazon", "Microsoft", "Google", "Adobe"],
    leetcodeUrl: "https://practice.geeksforgeeks.org/problems/depth-first-traversal-for-a-graph/1",
    videoUrl: "https://www.youtube.com/watch?v=Qzf1a--rhp8",
    visualizationType: "graph",
    description: "Given a connected undirected graph represented by an adjacency list `adj`, perform a Depth First Search (DFS) starting from vertex 0 and return the traversal order.",
    examples: [
      {
        input: "V = 5, adj = [[2,3,1], [0], [0,4], [0], [2]]",
        output: "[0, 2, 4, 3, 1]",
        explanation: "Starting from 0, visit neighbor 2, then deep into 4, backtracks to 3, then 1."
      },
      {
        input: "V = 4, adj = [[1,2], [0,2], [0,1,3], [2]]",
        output: "[0, 1, 2, 3]",
        explanation: "Traverses deepest path first before backtracking."
      }
    ],
    bruteForce: {
      approach: "Recursive DFS following each branch down to leaf nodes.",
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V) recursion stack"
    },
    optimized: {
      approach: "Recursive function `dfs(u)`: mark `u` visited, append `u` to result list, recursively call `dfs(v)` for all unvisited neighbors `v`.",
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V)"
    },
    solutions: {
      cpp: `void dfs(int u, vector<int> adj[], vector<bool>& vis, vector<int>& res) {
    vis[u] = true;
    res.push_back(u);
    for (int v : adj[u]) {
        if (!vis[v]) dfs(v, adj, vis, res);
    }
}
vector<int> dfsOfGraph(int V, vector<int> adj[]) {
    vector<int> res;
    vector<bool> vis(V, false);
    dfs(0, adj, vis, res);
    return res;
}`,
      java: `public class Solution {
    private void dfs(int u, ArrayList<ArrayList<Integer>> adj, boolean[] vis, ArrayList<Integer> res) {
        vis[u] = true;
        res.add(u);
        for (int v : adj.get(u)) {
            if (!vis[v]) dfs(v, adj, vis, res);
        }
    }
    public ArrayList<Integer> dfsOfGraph(int V, ArrayList<ArrayList<Integer>> adj) {
        ArrayList<Integer> res = new ArrayList<>();
        boolean[] vis = new boolean[V];
        dfs(0, adj, vis, res);
        return res;
    }
}`,
      python: `def dfsOfGraph(V, adj):
    res = []
    vis = [False] * V
    def dfs(u):
        vis[u] = True
        res.append(u)
        for v in adj[u]:
            if not vis[v]:
                dfs(v)
    dfs(0)
    return res`,
      javascript: `function dfsOfGraph(V, adj) {
    const res = [];
    const vis = new Array(V).fill(false);
    function dfs(u) {
        vis[u] = true;
        res.push(u);
        for (const v of adj[u]) {
            if (!vis[v]) dfs(v);
        }
    }
    dfs(0);
    return res;
}`
    },
    notes: "DFS is the backbone of connected components, topological sort, cycle detection, and strongly connected components (Kosaraju/Tarjan)."
  },
  {
    id: "graph_4",
    section: "graphs",
    order: 4,
    title: "Detect Cycle in an Undirected Graph (BFS & DFS)",
    difficulty: "Medium",
    priority: "★★★",
    patterns: ["Cycle Detection", "Parent Tracking", "BFS", "DFS"],
    companies: ["Amazon", "Microsoft", "Samsung", "Paytm", "Flipkart"],
    leetcodeUrl: "https://practice.geeksforgeeks.org/problems/detect-cycle-in-an-undirected-graph/1",
    videoUrl: "https://www.youtube.com/watch?v=BPlrALf1LDU",
    visualizationType: "graph",
    description: "Given an undirected graph with `V` vertices and `E` edges, determine whether the graph contains any cycle. Explain both DFS (with parent pointer) and BFS approaches.",
    examples: [
      {
        input: "V = 5, E = 5, adj = [[1], [0,2,4], [1,3], [2,4], [1,3]]",
        output: "true",
        explanation: "1-2-3-4-1 forms a cycle."
      },
      {
        input: "V = 4, E = 3, adj = [[1], [0,2], [1,3], [2]]",
        output: "false",
        explanation: "Graph is a straight line tree with no cycles."
      }
    ],
    bruteForce: {
      approach: "Remove each edge and check if vertices remain connected.",
      timeComplexity: "O(E * (V + E))",
      spaceComplexity: "O(V)"
    },
    optimized: {
      approach: "Run DFS or BFS tracking the `parent` of each node. If we encounter an already visited neighbor `v` that is NOT the parent of current node `u`, then a cycle exists!",
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V)"
    },
    solutions: {
      cpp: `bool dfs(int u, int p, vector<int> adj[], vector<bool>& vis) {
    vis[u] = true;
    for (int v : adj[u]) {
        if (!vis[v]) {
            if (dfs(v, u, adj, vis)) return true;
        } else if (v != p) {
            return true;
        }
    }
    return false;
}
bool isCycle(int V, vector<int> adj[]) {
    vector<bool> vis(V, false);
    for (int i = 0; i < V; i++) {
        if (!vis[i]) {
            if (dfs(i, -1, adj, vis)) return true;
        }
    }
    return false;
}`,
      java: `public boolean isCycle(int V, ArrayList<ArrayList<Integer>> adj) {
    boolean[] vis = new boolean[V];
    for (int i = 0; i < V; i++) {
        if (!vis[i]) {
            if (dfs(i, -1, adj, vis)) return true;
        }
    }
    return false;
}
private boolean dfs(int u, int p, ArrayList<ArrayList<Integer>> adj, boolean[] vis) {
    vis[u] = true;
    for (int v : adj.get(u)) {
        if (!vis[v]) {
            if (dfs(v, u, adj, vis)) return true;
        } else if (v != p) return true;
    }
    return false;
}`,
      python: `def isCycle(V, adj):
    vis = [False] * V
    def dfs(u, p):
        vis[u] = True
        for v in adj[u]:
            if not vis[v]:
                if dfs(v, u): return True
            elif v != p:
                return True
        return False
    for i in range(V):
        if not vis[i]:
            if dfs(i, -1): return True
    return False`,
      javascript: `function isCycle(V, adj) {
    const vis = new Array(V).fill(false);
    function dfs(u, p) {
        vis[u] = true;
        for (const v of adj[u]) {
            if (!vis[v]) {
                if (dfs(v, u)) return true;
            } else if (v !== p) {
                return true;
            }
        }
        return false;
    }
    for (let i = 0; i < V; i++) {
        if (!vis[i]) {
            if (dfs(i, -1)) return true;
        }
    }
    return false;
}`
    },
    notes: "Remember: checking `v != parent` is essential because in undirected graphs, every edge (u, v) is bi-directional."
  },
  {
    id: "graph_5",
    section: "graphs",
    order: 5,
    title: "Detect Cycle in a Directed Graph (DFS & Kahn's BFS)",
    difficulty: "Medium",
    priority: "★★★",
    patterns: ["Recursion Stack State", "Topological Sort", "Kahn's Algorithm"],
    companies: ["Google", "Amazon", "Microsoft", "Uber", "Goldman Sachs"],
    leetcodeUrl: "https://practice.geeksforgeeks.org/problems/detect-cycle-in-a-directed-graph/1",
    videoUrl: "https://www.youtube.com/watch?v=9twcmtQj4DU",
    visualizationType: "graph",
    description: "Given a directed graph with `V` vertices and `E` edges, determine whether it contains a cycle. Explain both DFS using an active recursion stack array (`pathVis`) and BFS using Kahn's algorithm (indegree count).",
    examples: [
      {
        input: "V = 4, adj = [[1], [2], [3], [1]]",
        output: "true",
        explanation: "Cycle exists: 1 -> 2 -> 3 -> 1."
      },
      {
        input: "V = 3, adj = [[1], [2], []]",
        output: "false",
        explanation: "Directed acyclic path: 0 -> 1 -> 2."
      }
    ],
    bruteForce: {
      approach: "Explore all possible simple paths from each node.",
      timeComplexity: "O(V!)",
      spaceComplexity: "O(V)"
    },
    optimized: {
      approach: "Kahn's BFS: Calculate in-degrees for all nodes. Push nodes with in-degree 0 to queue. Repeatedly dequeue, increment `count`, and decrement in-degree of neighbors. If count != V at the end, a cycle exists!",
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V)"
    },
    solutions: {
      cpp: `bool isCyclic(int V, vector<int> adj[]) {
    vector<int> inDegree(V, 0);
    for (int u = 0; u < V; u++) {
        for (int v : adj[u]) inDegree[v]++;
    }
    queue<int> q;
    for (int i = 0; i < V; i++) {
        if (inDegree[i] == 0) q.push(i);
    }
    int count = 0;
    while (!q.empty()) {
        int u = q.front(); q.pop();
        count++;
        for (int v : adj[u]) {
            if (--inDegree[v] == 0) q.push(v);
        }
    }
    return count != V;
}`,
      java: `public boolean isCyclic(int V, ArrayList<ArrayList<Integer>> adj) {
    int[] inDegree = new int[V];
    for (int u = 0; u < V; u++) {
        for (int v : adj.get(u)) inDegree[v]++;
    }
    Queue<Integer> q = new LinkedList<>();
    for (int i = 0; i < V; i++) {
        if (inDegree[i] == 0) q.offer(i);
    }
    int count = 0;
    while (!q.isEmpty()) {
        int u = q.poll();
        count++;
        for (int v : adj.get(u)) {
            if (--inDegree[v] == 0) q.offer(v);
        }
    }
    return count != V;
}`,
      python: `from collections import deque

def isCyclic(V, adj):
    in_degree = [0] * V
    for u in range(V):
        for v in adj[u]:
            in_degree[v] += 1
    q = deque([i for i in range(V) if in_degree[i] == 0])
    count = 0
    while q:
        u = q.popleft()
        count += 1
        for v in adj[u]:
            in_degree[v] -= 1
            if in_degree[v] == 0:
                q.append(v)
    return count != V`,
      javascript: `function isCyclic(V, adj) {
    const inDegree = new Array(V).fill(0);
    for (let u = 0; u < V; u++) {
        for (const v of adj[u]) inDegree[v]++;
    }
    const q = [];
    for (let i = 0; i < V; i++) {
        if (inDegree[i] === 0) q.push(i);
    }
    let count = 0, head = 0;
    while (head < q.length) {
        const u = q[head++];
        count++;
        for (const v of adj[u]) {
            inDegree[v]--;
            if (inDegree[v] === 0) q.push(v);
        }
    }
    return count !== V;
}`
    },
    notes: "Topological sorting can ONLY be performed on Directed Acyclic Graphs (DAGs). If topological sort cannot process all V nodes, the graph is cyclic."
  },
  {
    id: "graph_6",
    section: "graphs",
    order: 6,
    title: "Number of Connected Components",
    difficulty: "Medium",
    priority: "★★★",
    patterns: ["Connected Components", "BFS/DFS", "Disjoint Set Union"],
    companies: ["Amazon", "Microsoft", "Google", "LinkedIn"],
    leetcodeUrl: "https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/",
    videoUrl: "https://www.youtube.com/watch?v=8f1XPm4WOUc",
    visualizationType: "graph",
    description: "You have a graph of `n` nodes labeled from `0` to `n - 1`. You are given an integer `n` and an array `edges` where `edges[i] = [a_i, b_i]` indicates that there is an edge between `a_i` and `b_i` in the graph. Return the number of connected components in the graph.",
    examples: [
      {
        input: "n = 5, edges = [[0,1],[1,2],[3,4]]",
        output: "2",
        explanation: "Component 1: {0, 1, 2}. Component 2: {3, 4}."
      },
      {
        input: "n = 5, edges = [[0,1],[1,2],[2,3],[3,4]]",
        output: "1",
        explanation: "All nodes form a single connected component."
      }
    ],
    bruteForce: {
      approach: "Run BFS/DFS from each node, incrementing component counter.",
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V + E)"
    },
    optimized: {
      approach: "Iterate from node 0 to n - 1. If node is unvisited, launch a BFS/DFS traversal that visits every node in its component, and increment `count` by 1.",
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V + E)"
    },
    solutions: {
      cpp: `int countComponents(int n, vector<vector<int>>& edges) {
    vector<vector<int>> adj(n);
    for (auto& e : edges) {
        adj[e[0]].push_back(e[1]);
        adj[e[1]].push_back(e[0]);
    }
    vector<bool> vis(n, false);
    int count = 0;
    for (int i = 0; i < n; i++) {
        if (!vis[i]) {
            count++;
            queue<int> q;
            q.push(i);
            vis[i] = true;
            while (!q.empty()) {
                int u = q.front(); q.pop();
                for (int v : adj[u]) {
                    if (!vis[v]) {
                        vis[v] = true;
                        q.push(v);
                    }
                }
            }
        }
    }
    return count;
}`,
      java: `public int countComponents(int n, int[][] edges) {
    List<List<Integer>> adj = new ArrayList<>();
    for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
    for (int[] e : edges) {
        adj.get(e[0]).add(e[1]);
        adj.get(e[1]).add(e[0]);
    }
    boolean[] vis = new boolean[n];
    int count = 0;
    for (int i = 0; i < n; i++) {
        if (!vis[i]) {
            count++;
            dfs(i, adj, vis);
        }
    }
    return count;
}
private void dfs(int u, List<List<Integer>> adj, boolean[] vis) {
    vis[u] = true;
    for (int v : adj.get(u)) {
        if (!vis[v]) dfs(v, adj, vis);
    }
}`,
      python: `def countComponents(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    vis = [False] * n
    count = 0
    for i in range(n):
        if not vis[i]:
            count += 1
            stack = [i]
            vis[i] = True
            while stack:
                u = stack.pop()
                for v in adj[u]:
                    if not vis[v]:
                        vis[v] = True
                        stack.append(v)
    return count`,
      javascript: `function countComponents(n, edges) {
    const adj = Array.from({ length: n }, () => []);
    for (const [u, v] of edges) {
        adj[u].push(v);
        adj[v].push(u);
    }
    const vis = new Array(n).fill(false);
    let count = 0;
    for (let i = 0; i < n; i++) {
        if (!vis[i]) {
            count++;
            const q = [i];
            vis[i] = true;
            let head = 0;
            while (head < q.length) {
                const u = q[head++];
                for (const v of adj[u]) {
                    if (!vis[v]) {
                        vis[v] = true;
                        q.push(v);
                    }
                }
            }
        }
    }
    return count;
}`
    },
    notes: "Can also be solved using Disjoint Set Union (DSU) in O(E * alpha(V)) time starting with n components and decrementing on each successful union."
  },
  {
    id: "graph_7",
    section: "graphs",
    order: 7,
    title: "Number of Islands",
    difficulty: "Medium",
    priority: "★★★",
    patterns: ["Grid BFS/DFS", "Connected Components", "Matrix"],
    companies: ["Amazon", "Microsoft", "Google", "Meta", "Bloomberg"],
    leetcodeUrl: "https://leetcode.com/problems/number-of-islands/",
    videoUrl: "https://www.youtube.com/watch?v=pV2kpPD66nE",
    visualizationType: "grid",
    description: "Given an `m x n` 2D binary grid `grid` which represents a map of `'1'`s (land) and `'0'`s (water), return the number of islands. An island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically.",
    examples: [
      {
        input: `grid = [
  ["1","1","1","1","0"],
  ["1","1","0","1","0"],
  ["1","1","0","0","0"],
  ["0","0","0","0","0"]
]`,
        output: "1",
        explanation: "All connected '1's form a single large island."
      },
      {
        input: `grid = [
  ["1","1","0","0","0"],
  ["1","1","0","0","0"],
  ["0","0","1","0","0"],
  ["0","0","0","1","1"]
]`,
        output: "3",
        explanation: "Three separate disjoint land masses."
      }
    ],
    bruteForce: {
      approach: "Scan all cells, run DFS to mark visited cells in-place.",
      timeComplexity: "O(M * N)",
      spaceComplexity: "O(M * N)"
    },
    optimized: {
      approach: "Iterate over each cell (r, c). When `'1'` is found, increment island count and sink the island by flooding all 4-directionally adjacent `'1'`s to `'0'` (or marking visited).",
      timeComplexity: "O(M * N)",
      spaceComplexity: "O(M * N) worst case recursion stack"
    },
    solutions: {
      cpp: `void dfs(vector<vector<char>>& grid, int r, int c) {
    if (r < 0 || c < 0 || r >= grid.size() || c >= grid[0].size() || grid[r][c] != '1') return;
    grid[r][c] = '0';
    dfs(grid, r + 1, c);
    dfs(grid, r - 1, c);
    dfs(grid, r, c + 1);
    dfs(grid, r, c - 1);
}
int numIslands(vector<vector<char>>& grid) {
    int count = 0;
    for (int r = 0; r < grid.size(); r++) {
        for (int c = 0; c < grid[0].size(); c++) {
            if (grid[r][c] == '1') {
                count++;
                dfs(grid, r, c);
            }
        }
    }
    return count;
}`,
      java: `public int numIslands(char[][] grid) {
    int count = 0;
    for (int r = 0; r < grid.length; r++) {
        for (int c = 0; c < grid[0].length; c++) {
            if (grid[r][c] == '1') {
                count++;
                dfs(grid, r, c);
            }
        }
    }
    return count;
}
private void dfs(char[][] grid, int r, int c) {
    if (r < 0 || c < 0 || r >= grid.length || c >= grid[0].length || grid[r][c] != '1') return;
    grid[r][c] = '0';
    dfs(grid, r + 1, c);
    dfs(grid, r - 1, c);
    dfs(grid, r, c + 1);
    dfs(grid, r, c - 1);
}`,
      python: `def numIslands(grid):
    if not grid: return 0
    m, n = len(grid), len(grid[0])
    count = 0
    
    def dfs(r, c):
        if r < 0 or c < 0 or r >= m or c >= n or grid[r][c] != '1':
            return
        grid[r][c] = '0'
        dfs(r + 1, c)
        dfs(r - 1, c)
        dfs(r, c + 1)
        dfs(r, c - 1)
        
    for r in range(m):
        for c in range(n):
            if grid[r][c] == '1':
                count += 1
                dfs(r, c)
    return count`,
      javascript: `function numIslands(grid) {
    if (!grid || grid.length === 0) return 0;
    const m = grid.length, n = grid[0].length;
    let count = 0;
    
    function dfs(r, c) {
        if (r < 0 || c < 0 || r >= m || c >= n || grid[r][c] !== '1') return;
        grid[r][c] = '0';
        dfs(r + 1, c);
        dfs(r - 1, c);
        dfs(r, c + 1);
        dfs(r, c - 1);
    }
    
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            if (grid[r][c] === '1') {
                count++;
                dfs(r, c);
            }
        }
    }
    return count;
}`
    },
    notes: "Modifying the input grid directly to '0' saves O(M*N) extra space for a visited matrix. Always ask the interviewer if mutating input is allowed!"
  },
  {
    id: "graph_8",
    section: "graphs",
    order: 8,
    title: "Shortest Path in an Unweighted Graph (BFS)",
    difficulty: "Medium",
    priority: "★★★",
    patterns: ["BFS", "Shortest Path", "Queue"],
    companies: ["Amazon", "Google", "Flipkart", "Uber"],
    leetcodeUrl: "https://practice.geeksforgeeks.org/problems/shortest-path-in-undirected-graph-having-unit-distance/1",
    videoUrl: "https://www.youtube.com/watch?v=C4gHSBRNq24",
    visualizationType: "graph",
    description: "You are given an undirected graph with `N` nodes and unit weights (each edge weight = 1). Find the shortest path distance from a given source node `src` to all other nodes in the graph. If a node is unreachable, return -1.",
    examples: [
      {
        input: "N = 9, edges = [[0,1],[0,3],[1,2],[3,4],[4,5],[2,6],[5,6],[6,7],[7,8]], src = 0",
        output: "[0, 1, 2, 1, 2, 3, 3, 4, 5]",
        explanation: "Shortest distances from node 0 to each vertex."
      },
      {
        input: "N = 4, edges = [[0,1],[1,2]], src = 0",
        output: "[0, 1, 2, -1]",
        explanation: "Node 3 has no edges, distance is -1."
      }
    ],
    bruteForce: {
      approach: "DFS to explore all paths and find minimum distance.",
      timeComplexity: "O(V!) in cyclic graphs",
      spaceComplexity: "O(V)"
    },
    optimized: {
      approach: "Standard BFS: initialize `dist` array to infinity (-1). Set `dist[src] = 0` and push `src` to queue. For each popped node `u`, update `dist[v] = dist[u] + 1` for each unvisited neighbor `v` and push `v` to queue.",
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V)"
    },
    solutions: {
      cpp: `vector<int> shortestPath(vector<vector<int>>& edges, int N, int M, int src) {
    vector<vector<int>> adj(N);
    for (auto& e : edges) {
        adj[e[0]].push_back(e[1]);
        adj[e[1]].push_back(e[0]);
    }
    vector<int> dist(N, -1);
    queue<int> q;
    dist[src] = 0;
    q.push(src);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        for (int v : adj[u]) {
            if (dist[v] == -1) {
                dist[v] = dist[u] + 1;
                q.push(v);
            }
        }
    }
    return dist;
}`,
      java: `public int[] shortestPath(int[][] edges, int n, int m, int src) {
    List<List<Integer>> adj = new ArrayList<>();
    for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
    for (int[] e : edges) {
        adj.get(e[0]).add(e[1]);
        adj.get(e[1]).add(e[0]);
    }
    int[] dist = new int[n];
    Arrays.fill(dist, -1);
    Queue<Integer> q = new LinkedList<>();
    dist[src] = 0;
    q.offer(src);
    while (!q.isEmpty()) {
        int u = q.poll();
        for (int v : adj.get(u)) {
            if (dist[v] == -1) {
                dist[v] = dist[u] + 1;
                q.offer(v);
            }
        }
    }
    return dist;
}`,
      python: `from collections import deque

def shortestPath(edges, N, src):
    adj = [[] for _ in range(N)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    dist = [-1] * N
    dist[src] = 0
    q = deque([src])
    while q:
        u = q.popleft()
        for v in adj[u]:
            if dist[v] == -1:
                dist[v] = dist[u] + 1
                q.append(v)
    return dist`,
      javascript: `function shortestPath(edges, N, src) {
    const adj = Array.from({ length: N }, () => []);
    for (const [u, v] of edges) {
        adj[u].push(v);
        adj[v].push(u);
    }
    const dist = new Array(N).fill(-1);
    dist[src] = 0;
    const q = [src];
    let head = 0;
    while (head < q.length) {
        const u = q[head++];
        for (const v of adj[u]) {
            if (dist[v] === -1) {
                dist[v] = dist[u] + 1;
                q.push(v);
            }
        }
    }
    return dist;
}`
    },
    notes: "When edge weights are uniform (1), Dijkstra reduces directly to simple BFS."
  },
  {
    id: "graph_9",
    section: "graphs",
    order: 9,
    title: "Dijkstra's Algorithm (Shortest Path in Weighted Graph)",
    difficulty: "Medium",
    priority: "★★★",
    patterns: ["Greedy", "Min-Heap", "Single Source Shortest Path"],
    companies: ["Google", "Amazon", "Microsoft", "Meta", "Uber", "Apple"],
    leetcodeUrl: "https://practice.geeksforgeeks.org/problems/implementing-dijkstra-set-1-adjacency-matrix/1",
    videoUrl: "https://www.youtube.com/watch?v=V6H1qAeB-l4",
    visualizationType: "graph",
    description: "Given a weighted, undirected and connected graph of `V` vertices and an adjacency list where `adj[i]` contains pairs `(vertex, weight)`. Find the shortest distance from the source vertex `S` to all other vertices. Edge weights are non-negative.",
    examples: [
      {
        input: "V = 3, adj = [[[1, 1], [2, 6]], [[2, 3]], []], S = 0",
        output: "[0, 1, 4]",
        explanation: "Shortest path to 0 is 0. To 1 is 1 (0->1). To 2 is 4 (0->1->2 with 1+3=4)."
      },
      {
        input: "V = 2, adj = [[[1, 9]], []], S = 0",
        output: "[0, 9]",
        explanation: "Direct edge from 0 to 1 with weight 9."
      }
    ],
    bruteForce: {
      approach: "Using a simple distance array without priority queue: each step takes O(V) to find minimum distance node.",
      timeComplexity: "O(V^2)",
      spaceComplexity: "O(V)"
    },
    optimized: {
      approach: "Use a Min-Priority Queue of pairs `(dist, node)`. Extract node with minimum tentative distance. Relax all its outgoing edges. If `dist[u] + weight < dist[v]`, update `dist[v]` and push `(dist[v], v)` into PQ.",
      timeComplexity: "O((V + E) log V)",
      spaceComplexity: "O(V + E)"
    },
    solutions: {
      cpp: `vector<int> dijkstra(int V, vector<vector<int>> adj[], int S) {
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> pq;
    vector<int> dist(V, 1e9);
    dist[S] = 0;
    pq.push({0, S});
    while (!pq.empty()) {
        int d = pq.top().first;
        int u = pq.top().second;
        pq.pop();
        if (d > dist[u]) continue;
        for (auto& edge : adj[u]) {
            int v = edge[0];
            int w = edge[1];
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.push({dist[v], v});
            }
        }
    }
    return dist;
}`,
      java: `public int[] dijkstra(int V, ArrayList<ArrayList<ArrayList<Integer>>> adj, int S) {
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);
    int[] dist = new int[V];
    Arrays.fill(dist, Integer.MAX_VALUE);
    dist[S] = 0;
    pq.offer(new int[]{0, S});
    while (!pq.isEmpty()) {
        int[] top = pq.poll();
        int d = top[0], u = top[1];
        if (d > dist[u]) continue;
        for (ArrayList<Integer> edge : adj.get(u)) {
            int v = edge.get(0), w = edge.get(1);
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.offer(new int[]{dist[v], v});
            }
        }
    }
    return dist;
}`,
      python: `import heapq

def dijkstra(V, adj, S):
    dist = [float('inf')] * V
    dist[S] = 0
    pq = [(0, S)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]: continue
        for v, w in adj[u]:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                heapq.heappush(pq, (dist[v], v))
    return dist`,
      javascript: `function dijkstra(V, adj, S) {
    const dist = new Array(V).fill(Infinity);
    dist[S] = 0;
    // Simple priority list simulation
    const pq = [[0, S]];
    while (pq.length > 0) {
        pq.sort((a, b) => a[0] - b[0]);
        const [d, u] = pq.shift();
        if (d > dist[u]) continue;
        for (const [v, w] of adj[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.push([dist[v], v]);
            }
        }
    }
    return dist;
}`
    },
    notes: "Dijkstra DOES NOT work with negative edge weights! It can fall into infinite loops or produce wrong shortest paths when negative cycles or negative edges are present. For negative weights, use Bellman-Ford."
  },
  {
    id: "graph_10",
    section: "graphs",
    order: 10,
    title: "Bellman-Ford Algorithm (Handles Negative Weights & Detects Negative Cycles)",
    difficulty: "Medium",
    priority: "★★★",
    patterns: ["Dynamic Programming", "Relaxation", "Negative Cycles"],
    companies: ["Microsoft", "Google", "Amazon", "Directi"],
    leetcodeUrl: "https://practice.geeksforgeeks.org/problems/distance-from-the-source-bellman-ford-algorithm/1",
    videoUrl: "https://www.youtube.com/watch?v=0vVofAhAYjc",
    visualizationType: "graph",
    description: "Given a weighted and directed graph of `V` vertices and `edges`, find the shortest distance from vertex `S` to all other vertices. Unlike Dijkstra, Bellman-Ford correctly handles negative edge weights. If a negative weight cycle is detected, return `[-1]`.",
    examples: [
      {
        input: "V = 3, edges = [[0,1,5], [1,0,3], [1,2,-1], [2,0,1]], S = 2",
        output: "[1, 6, 0]",
        explanation: "Shortest distances from source node 2 computed properly despite negative weight."
      },
      {
        input: "V = 2, edges = [[0,1,-5], [1,0,-2]], S = 0",
        output: "[-1]",
        explanation: "Cycle 0->1->0 has weight -7 < 0 (negative weight cycle)."
      }
    ],
    bruteForce: {
      approach: "Explore all V! permutations of paths.",
      timeComplexity: "O(V!)",
      spaceComplexity: "O(V)"
    },
    optimized: {
      approach: "Relax all E edges V - 1 times. After V - 1 relaxations, shortest paths are guaranteed. Run a V-th relaxation check: if any distance can still be reduced, a negative weight cycle exists!",
      timeComplexity: "O(V * E)",
      spaceComplexity: "O(V)"
    },
    solutions: {
      cpp: `vector<int> bellmanFord(int V, vector<vector<int>>& edges, int S) {
    vector<int> dist(V, 1e8);
    dist[S] = 0;
    for (int i = 0; i < V - 1; i++) {
        for (auto& e : edges) {
            int u = e[0], v = e[1], w = e[2];
            if (dist[u] != 1e8 && dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
            }
        }
    }
    // Check for negative cycle
    for (auto& e : edges) {
        int u = e[0], v = e[1], w = e[2];
        if (dist[u] != 1e8 && dist[u] + w < dist[v]) {
            return {-1}; // Negative cycle detected
        }
    }
    return dist;
}`,
      java: `public int[] bellmanFord(int V, int[][] edges, int S) {
    int[] dist = new int[V];
    Arrays.fill(dist, 100000000);
    dist[S] = 0;
    for (int i = 0; i < V - 1; i++) {
        for (int[] e : edges) {
            int u = e[0], v = e[1], w = e[2];
            if (dist[u] != 100000000 && dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
            }
        }
    }
    for (int[] e : edges) {
        int u = e[0], v = e[1], w = e[2];
        if (dist[u] != 100000000 && dist[u] + w < dist[v]) {
            return new int[]{-1};
        }
    }
    return dist;
}`,
      python: `def bellmanFord(V, edges, S):
    dist = [float('inf')] * V
    dist[S] = 0
    for _ in range(V - 1):
        for u, v, w in edges:
            if dist[u] != float('inf') and dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
    for u, v, w in edges:
        if dist[u] != float('inf') and dist[u] + w < dist[v]:
            return [-1]
    return dist`,
      javascript: `function bellmanFord(V, edges, S) {
    const dist = new Array(V).fill(1e8);
    dist[S] = 0;
    for (let i = 0; i < V - 1; i++) {
        for (const [u, v, w] of edges) {
            if (dist[u] !== 1e8 && dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
            }
        }
    }
    for (const [u, v, w] of edges) {
        if (dist[u] !== 1e8 && dist[u] + w < dist[v]) {
            return [-1];
        }
    }
    return dist;
}`
    },
    notes: "Why V - 1 relaxations? In a graph of V vertices, the longest simple path without cycles has at most V - 1 edges. Each round of relaxation propagates distances by at least 1 edge length."
  },
  {
    id: "graph_11",
    section: "graphs",
    order: 11,
    title: "Floyd-Warshall Algorithm (All-Pairs Shortest Path)",
    difficulty: "Medium",
    priority: "★★★",
    patterns: ["Dynamic Programming", "All-Pairs Shortest Path", "Matrix"],
    companies: ["Google", "Microsoft", "Samsung", "Adobe"],
    leetcodeUrl: "https://practice.geeksforgeeks.org/problems/implementing-floyd-warshall2042/1",
    videoUrl: "https://www.youtube.com/watch?v=YbY8455bJZk",
    visualizationType: "grid",
    description: "Given a weighted directed graph represented as an adjacency matrix `matrix`, find the shortest distance between every pair of vertices. If vertex `j` is unreachable from `i`, `matrix[i][j]` is -1. Update the matrix in-place. If there is a negative cycle, `matrix[i][i] < 0` for some vertex `i`.",
    examples: [
      {
        input: `matrix = [
  [0, 2, -1, -1],
  [1, 0, 3, -1],
  [-1, -1, 0, -1],
  [3, 5, 4, 0]
]`,
        output: "Shortest path matrix for all (i, j) pairs",
        explanation: "Finds shortest distances considering every vertex k as an intermediate node."
      },
      {
        input: `matrix = [[0, 25], [-1, 0]]`,
        output: `[[0, 25], [-1, 0]]`,
        explanation: "Direct distance is already the shortest."
      }
    ],
    bruteForce: {
      approach: "Run Dijkstra from every vertex: O(V * (V + E) log V). Does not work with negative edges.",
      timeComplexity: "O(V^3 log V)",
      spaceComplexity: "O(V^2)"
    },
    optimized: {
      approach: "Dynamic programming DP[i][j] = min(DP[i][j], DP[i][k] + DP[k][j]) for intermediate vertex k from 0 to V - 1.",
      timeComplexity: "O(V^3)",
      spaceComplexity: "O(1) in-place matrix"
    },
    solutions: {
      cpp: `void shortest_distance(vector<vector<int>>& matrix) {
    int n = matrix.size();
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (matrix[i][j] == -1) matrix[i][j] = 1e9;
            if (i == j) matrix[i][j] = 0;
        }
    }
    for (int k = 0; k < n; k++) {
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                if (matrix[i][k] != 1e9 && matrix[k][j] != 1e9) {
                    matrix[i][j] = min(matrix[i][j], matrix[i][k] + matrix[k][j]);
                }
            }
        }
    }
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (matrix[i][j] == 1e9) matrix[i][j] = -1;
        }
    }
}`,
      java: `public void shortest_distance(int[][] matrix) {
    int n = matrix.length;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (matrix[i][j] == -1) matrix[i][j] = (int)1e9;
            if (i == j) matrix[i][j] = 0;
        }
    }
    for (int k = 0; k < n; k++) {
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                if (matrix[i][k] != (int)1e9 && matrix[k][j] != (int)1e9) {
                    matrix[i][j] = Math.min(matrix[i][j], matrix[i][k] + matrix[k][j]);
                }
            }
        }
    }
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (matrix[i][j] == (int)1e9) matrix[i][j] = -1;
        }
    }
}`,
      python: `def shortest_distance(matrix):
    n = len(matrix)
    for i in range(n):
        for j in range(n):
            if matrix[i][j] == -1: matrix[i][j] = float('inf')
            if i == j: matrix[i][j] = 0
            
    for k in range(n):
        for i in range(n):
            for j in range(n):
                if matrix[i][k] + matrix[k][j] < matrix[i][j]:
                    matrix[i][j] = matrix[i][k] + matrix[k][j]
                    
    for i in range(n):
        for j in range(n):
            if matrix[i][j] == float('inf'): matrix[i][j] = -1`,
      javascript: `function shortestDistance(matrix) {
    const n = matrix.length;
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            if (matrix[i][j] === -1) matrix[i][j] = Infinity;
            if (i === j) matrix[i][j] = 0;
        }
    }
    for (let k = 0; k < n; k++) {
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < n; j++) {
                if (matrix[i][k] + matrix[k][j] < matrix[i][j]) {
                    matrix[i][j] = matrix[i][k] + matrix[k][j];
                }
            }
        }
    }
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            if (matrix[i][j] === Infinity) matrix[i][j] = -1;
        }
    }
    return matrix;
}`
    },
    notes: "Outer loop MUST be k (the intermediate node). If k is placed in the inner loop, optimal multi-hop paths will not be discovered!"
  },
  {
    id: "graph_12",
    section: "graphs",
    order: 12,
    title: "Topological Sort (Kahn's BFS & DFS)",
    difficulty: "Medium",
    priority: "★★★",
    patterns: ["DAG", "Indegree", "Kahn's Algorithm", "DFS with Stack"],
    companies: ["Amazon", "Microsoft", "Google", "Oracle", "Flipkart"],
    leetcodeUrl: "https://practice.geeksforgeeks.org/problems/topological-sort/1",
    videoUrl: "https://www.youtube.com/watch?v=73sneFXuTEg",
    visualizationType: "graph",
    description: "Given a Directed Acyclic Graph (DAG) with `V` vertices and `E` edges, output any valid topological ordering of the vertices. In a topological sort, for every directed edge `u -> v`, vertex `u` must appear before `v` in the ordering.",
    examples: [
      {
        input: "V = 6, edges = [[5,0],[5,2],[2,3],[3,1],[4,0],[4,1]]",
        output: "[5, 4, 2, 3, 1, 0] (one valid order)",
        explanation: "All prerequisite dependencies are satisfied."
      },
      {
        input: "V = 4, edges = [[1,0],[2,0],[3,0]]",
        output: "[1, 2, 3, 0]",
        explanation: "Node 0 has in-degree 3 and must be placed last."
      }
    ],
    bruteForce: {
      approach: "Check all V! permutations to verify if edge direction holds.",
      timeComplexity: "O(V! * E)",
      spaceComplexity: "O(V)"
    },
    optimized: {
      approach: "Kahn's Algorithm (BFS): compute in-degree of all nodes. Enqueue all nodes with in-degree 0. While queue is not empty, dequeue node `u`, append to result, and decrement in-degree of its neighbors. When neighbor reaches in-degree 0, enqueue it.",
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V)"
    },
    solutions: {
      cpp: `vector<int> topoSort(int V, vector<int> adj[]) {
    vector<int> inDegree(V, 0);
    for (int u = 0; u < V; u++) {
        for (int v : adj[u]) inDegree[v]++;
    }
    queue<int> q;
    for (int i = 0; i < V; i++) {
        if (inDegree[i] == 0) q.push(i);
    }
    vector<int> topo;
    while (!q.empty()) {
        int u = q.front(); q.pop();
        topo.push_back(u);
        for (int v : adj[u]) {
            if (--inDegree[v] == 0) q.push(v);
        }
    }
    return topo;
}`,
      java: `public int[] topoSort(int V, ArrayList<ArrayList<Integer>> adj) {
    int[] inDegree = new int[V];
    for (int u = 0; u < V; u++) {
        for (int v : adj.get(u)) inDegree[v]++;
    }
    Queue<Integer> q = new LinkedList<>();
    for (int i = 0; i < V; i++) {
        if (inDegree[i] == 0) q.offer(i);
    }
    int[] topo = new int[V];
    int idx = 0;
    while (!q.isEmpty()) {
        int u = q.poll();
        topo[idx++] = u;
        for (int v : adj.get(u)) {
            if (--inDegree[v] == 0) q.offer(v);
        }
    }
    return topo;
}`,
      python: `from collections import deque

def topoSort(V, adj):
    in_degree = [0] * V
    for u in range(V):
        for v in adj[u]:
            in_degree[v] += 1
    q = deque([i for i in range(V) if in_degree[i] == 0])
    topo = []
    while q:
        u = q.popleft()
        topo.append(u)
        for v in adj[u]:
            in_degree[v] -= 1
            if in_degree[v] == 0:
                q.append(v)
    return topo`,
      javascript: `function topoSort(V, adj) {
    const inDegree = new Array(V).fill(0);
    for (let u = 0; u < V; u++) {
        for (const v of adj[u]) inDegree[v]++;
    }
    const q = [];
    for (let i = 0; i < V; i++) {
        if (inDegree[i] === 0) q.push(i);
    }
    const topo = [];
    let head = 0;
    while (head < q.length) {
        const u = q[head++];
        topo.push(u);
        for (const v of adj[u]) {
            inDegree[v]--;
            if (inDegree[v] === 0) q.push(v);
        }
    }
    return topo;
}`
    },
    notes: "Topological sorting only applies to DAGs (Directed Acyclic Graphs). It is used for build systems (Makefile), package managers (npm), and course schedules."
  },
  {
    id: "graph_13",
    section: "graphs",
    order: 13,
    title: "Course Schedule (Can all courses be finished?)",
    difficulty: "Medium",
    priority: "★★★",
    patterns: ["DAG", "Cycle Detection", "Topological Sort"],
    companies: ["Amazon", "Google", "Microsoft", "Meta", "Apple"],
    leetcodeUrl: "https://leetcode.com/problems/course-schedule/",
    videoUrl: "https://www.youtube.com/watch?v=EgI5nU9etnU",
    visualizationType: "graph",
    description: "There are a total of `numCourses` courses you have to take, labeled from `0` to `numCourses - 1`. You are given an array `prerequisites` where `prerequisites[i] = [a_i, b_i]` indicates that you must take course `b_i` first if you want to take course `a_i`. Return `true` if you can finish all courses. Otherwise, return `false`.",
    examples: [
      {
        input: "numCourses = 2, prerequisites = [[1,0]]",
        output: "true",
        explanation: "Take course 0 first, then course 1. Possible to finish all."
      },
      {
        input: "numCourses = 2, prerequisites = [[1,0],[0,1]]",
        output: "false",
        explanation: "Deadlock cycle: course 1 requires course 0 and course 0 requires course 1."
      }
    ],
    bruteForce: {
      approach: "DFS path exploration checking for repeat visits.",
      timeComplexity: "O(V^2)",
      spaceComplexity: "O(V)"
    },
    optimized: {
      approach: "Model as a directed graph where an edge `b -> a` exists. Check if graph is a DAG using Kahn's algorithm. If count of processed courses equals `numCourses`, return true; otherwise cycle exists, return false.",
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V + E)"
    },
    solutions: {
      cpp: `bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {
    vector<vector<int>> adj(numCourses);
    vector<int> inDegree(numCourses, 0);
    for (auto& p : prerequisites) {
        adj[p[1]].push_back(p[0]);
        inDegree[p[0]]++;
    }
    queue<int> q;
    for (int i = 0; i < numCourses; i++) {
        if (inDegree[i] == 0) q.push(i);
    }
    int count = 0;
    while (!q.empty()) {
        int u = q.front(); q.pop();
        count++;
        for (int v : adj[u]) {
            if (--inDegree[v] == 0) q.push(v);
        }
    }
    return count == numCourses;
}`,
      java: `public boolean canFinish(int numCourses, int[][] prerequisites) {
    List<List<Integer>> adj = new ArrayList<>();
    for (int i = 0; i < numCourses; i++) adj.add(new ArrayList<>());
    int[] inDegree = new int[numCourses];
    for (int[] p : prerequisites) {
        adj.get(p[1]).add(p[0]);
        inDegree[p[0]]++;
    }
    Queue<Integer> q = new LinkedList<>();
    for (int i = 0; i < numCourses; i++) {
        if (inDegree[i] == 0) q.offer(i);
    }
    int count = 0;
    while (!q.isEmpty()) {
        int u = q.poll();
        count++;
        for (int v : adj.get(u)) {
            if (--inDegree[v] == 0) q.offer(v);
        }
    }
    return count == numCourses;
}`,
      python: `from collections import deque

def canFinish(numCourses, prerequisites):
    adj = [[] for _ in range(numCourses)]
    in_degree = [0] * numCourses
    for dest, src in prerequisites:
        adj[src].append(dest)
        in_degree[dest] += 1
        
    q = deque([i for i in range(numCourses) if in_degree[i] == 0])
    count = 0
    while q:
        u = q.popleft()
        count += 1
        for v in adj[u]:
            in_degree[v] -= 1
            if in_degree[v] == 0:
                q.append(v)
    return count == numCourses`,
      javascript: `function canFinish(numCourses, prerequisites) {
    const adj = Array.from({ length: numCourses }, () => []);
    const inDegree = new Array(numCourses).fill(0);
    for (const [dest, src] of prerequisites) {
        adj[src].push(dest);
        inDegree[dest]++;
    }
    const q = [];
    for (let i = 0; i < numCourses; i++) {
        if (inDegree[i] === 0) q.push(i);
    }
    let count = 0, head = 0;
    while (head < q.length) {
        const u = q[head++];
        count++;
        for (const v of adj[u]) {
            inDegree[v]--;
            if (inDegree[v] === 0) q.push(v);
        }
    }
    return count === numCourses;
}`
    },
    notes: "Course Schedule II asks for the actual order of courses. Simply return the `topo` array if `count == numCourses`, else return `[]`."
  },
  {
    id: "graph_14",
    section: "graphs",
    order: 14,
    title: "Minimum Spanning Tree - Prim's Algorithm",
    difficulty: "Medium",
    priority: "★★★",
    patterns: ["Greedy", "MST", "Min-Heap"],
    companies: ["Amazon", "Microsoft", "Cisco", "Adobe"],
    leetcodeUrl: "https://practice.geeksforgeeks.org/problems/minimum-spanning-tree/1",
    videoUrl: "https://www.youtube.com/watch?v=mJcZjjKzyqk",
    visualizationType: "graph",
    description: "Given a weighted, undirected and connected graph of `V` vertices and `E` edges. Find the sum of weights of the edges of the Minimum Spanning Tree (MST) using Prim's algorithm.",
    examples: [
      {
        input: "V = 3, E = 3, edges = [[0,1,5],[1,2,10],[0,2,1]]",
        output: "6",
        explanation: "Edges in MST: (0, 2) weight 1, and (0, 1) weight 5. Total weight = 6."
      },
      {
        input: "V = 2, E = 1, edges = [[0,1,5]]",
        output: "5",
        explanation: "Single edge MST weight is 5."
      }
    ],
    bruteForce: {
      approach: "Generate all possible spanning trees and find the one with minimal weight.",
      timeComplexity: "Exponential",
      spaceComplexity: "O(V)"
    },
    optimized: {
      approach: "Prim's Algorithm: Maintain a boolean array `inMST` and a Min-Heap of `{weight, node}`. Start from node 0. Pop min-weight edge. If node is already in MST, continue; else mark in MST and add weight to MST sum. Push all adjacent unvisited edges to min-heap.",
      timeComplexity: "O(E log V)",
      spaceComplexity: "O(V + E)"
    },
    solutions: {
      cpp: `int spanningTree(int V, vector<vector<int>> adj[]) {
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> pq;
    vector<bool> inMST(V, false);
    pq.push({0, 0}); // {weight, node}
    int sum = 0;
    while (!pq.empty()) {
        auto top = pq.top(); pq.pop();
        int w = top.first, u = top.second;
        if (inMST[u]) continue;
        inMST[u] = true;
        sum += w;
        for (auto& edge : adj[u]) {
            int v = edge[0], weight = edge[1];
            if (!inMST[v]) pq.push({weight, v});
        }
    }
    return sum;
}`,
      java: `public int spanningTree(int V, int E, List<List<int[]>> adj) {
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);
    boolean[] inMST = new boolean[V];
    pq.offer(new int[]{0, 0});
    int sum = 0;
    while (!pq.isEmpty()) {
        int[] top = pq.poll();
        int w = top[0], u = top[1];
        if (inMST[u]) continue;
        inMST[u] = true;
        sum += w;
        for (int[] edge : adj.get(u)) {
            int v = edge[0], weight = edge[1];
            if (!inMST[v]) pq.offer(new int[]{weight, v});
        }
    }
    return sum;
}`,
      python: `import heapq

def spanningTree(V, adj):
    pq = [(0, 0)] # (weight, node)
    in_mst = [False] * V
    total_weight = 0
    while pq:
        w, u = heapq.heappop(pq)
        if in_mst[u]: continue
        in_mst[u] = True
        total_weight += w
        for v, weight in adj[u]:
            if not in_mst[v]:
                heapq.heappush(pq, (weight, v))
    return total_weight`,
      javascript: `function spanningTree(V, adj) {
    const inMST = new Array(V).fill(false);
    const pq = [[0, 0]];
    let totalWeight = 0;
    while (pq.length > 0) {
        pq.sort((a, b) => a[0] - b[0]);
        const [w, u] = pq.shift();
        if (inMST[u]) continue;
        inMST[u] = true;
        totalWeight += w;
        for (const [v, weight] of adj[u]) {
            if (!inMST[v]) pq.push([weight, v]);
        }
    }
    return totalWeight;
}`
    },
    notes: "Prim's algorithm grows a single tree vertex-by-vertex. It is particularly efficient for dense graphs where E is close to V^2."
  },
  {
    id: "graph_15",
    section: "graphs",
    order: 15,
    title: "Minimum Spanning Tree - Kruskal's Algorithm",
    difficulty: "Medium",
    priority: "★★★",
    patterns: ["Greedy", "Disjoint Set Union", "MST", "Sorting"],
    companies: ["Amazon", "Microsoft", "Google", "Samsung"],
    leetcodeUrl: "https://practice.geeksforgeeks.org/problems/minimum-spanning-tree/1",
    videoUrl: "https://www.youtube.com/watch?v=DMnDM_sxVig",
    visualizationType: "graph",
    description: "Given a weighted undirected graph of `V` vertices and `E` edges, find the sum of weights of the edges in its Minimum Spanning Tree (MST) using Kruskal's algorithm and Disjoint Set Union (DSU).",
    examples: [
      {
        input: "V = 3, edges = [[0,1,5],[1,2,10],[0,2,1]]",
        output: "6",
        explanation: "Sorted edges: (0,2,1), (0,1,5), (1,2,10). Pick (0,2) and (0,1). Skip (1,2) as it forms a cycle. Sum = 6."
      },
      {
        input: "V = 4, edges = [[0,1,1],[1,3,3],[3,2,4],[2,0,2],[0,3,2]]",
        output: "5",
        explanation: "MST picks edges (0,1,1), (0,2,2), (0,3,2). Total = 5."
      }
    ],
    bruteForce: {
      approach: "Sort edges, add to graph and run cycle detection DFS for each edge.",
      timeComplexity: "O(E * (V + E))",
      spaceComplexity: "O(V)"
    },
    optimized: {
      approach: "Kruskal's Algorithm: Sort all edges by weight ascending. Initialize DSU for V elements. Iterate over sorted edges: if find(u) != find(v), take edge, add weight to MST sum, and union(u, v). Stop when V - 1 edges are picked.",
      timeComplexity: "O(E log E)",
      spaceComplexity: "O(V + E)"
    },
    solutions: {
      cpp: `class DSU {
    vector<int> parent, rank;
public:
    DSU(int n) {
        parent.resize(n);
        iota(parent.begin(), parent.end(), 0);
        rank.assign(n, 0);
    }
    int find(int i) {
        if (parent[i] == i) return i;
        return parent[i] = find(parent[i]);
    }
    bool unite(int i, int j) {
        int root_i = find(i), root_j = find(j);
        if (root_i != root_j) {
            if (rank[root_i] < rank[root_j]) swap(root_i, root_j);
            parent[root_j] = root_i;
            if (rank[root_i] == rank[root_j]) rank[root_i]++;
            return true;
        }
        return false;
    }
};

int kruskalMST(int V, vector<vector<int>>& edges) {
    // edges: [u, v, w]
    sort(edges.begin(), edges.end(), [](auto& a, auto& b) { return a[2] < b[2]; });
    DSU dsu(V);
    int mstWeight = 0, count = 0;
    for (auto& e : edges) {
        if (dsu.unite(e[0], e[1])) {
            mstWeight += e[2];
            if (++count == V - 1) break;
        }
    }
    return mstWeight;
}`,
      java: `public class Kruskal {
    static class DSU {
        int[] parent, rank;
        DSU(int n) {
            parent = new int[n];
            rank = new int[n];
            for (int i = 0; i < n; i++) parent[i] = i;
        }
        int find(int i) {
            if (parent[i] == i) return i;
            return parent[i] = find(parent[i]);
        }
        boolean union(int i, int j) {
            int root_i = find(i), root_j = find(j);
            if (root_i != root_j) {
                if (rank[root_i] < rank[root_j]) { int t = root_i; root_i = root_j; root_j = t; }
                parent[root_j] = root_i;
                if (rank[root_i] == rank[root_j]) rank[root_i]++;
                return true;
            }
            return false;
        }
    }
    public int kruskalMST(int V, int[][] edges) {
        Arrays.sort(edges, (a, b) -> a[2] - b[2]);
        DSU dsu = new DSU(V);
        int mstWeight = 0, count = 0;
        for (int[] e : edges) {
            if (dsu.union(e[0], e[1])) {
                mstWeight += e[2];
                if (++count == V - 1) break;
            }
        }
        return mstWeight;
    }
}`,
      python: `class DSU:
    def __init__(self, n):
        self.parent = list(range(n))
        self.rank = [0] * n
    def find(self, i):
        if self.parent[i] == i: return i
        self.parent[i] = self.find(self.parent[i])
        return self.parent[i]
    def union(self, i, j):
        root_i, root_j = self.find(i), self.find(j)
        if root_i != root_j:
            if self.rank[root_i] < self.rank[root_j]:
                root_i, root_j = root_j, root_i
            self.parent[root_j] = root_i
            if self.rank[root_i] == self.rank[root_j]:
                self.rank[root_i] += 1
            return True
        return False

def kruskalMST(V, edges):
    edges.sort(key=lambda x: x[2])
    dsu = DSU(V)
    mst_weight = 0
    count = 0
    for u, v, w in edges:
        if dsu.union(u, v):
            mst_weight += w
            count += 1
            if count == V - 1: break
    return mst_weight`,
      javascript: `function kruskalMST(V, edges) {
    edges.sort((a, b) => a[2] - b[2]);
    const parent = Array.from({ length: V }, (_, i) => i);
    const rank = new Array(V).fill(0);
    function find(i) {
        if (parent[i] === i) return i;
        return parent[i] = find(parent[i]);
    }
    function union(i, j) {
        let r1 = find(i), r2 = find(j);
        if (r1 !== r2) {
            if (rank[r1] < rank[r2]) [r1, r2] = [r2, r1];
            parent[r2] = r1;
            if (rank[r1] === rank[r2]) rank[r1]++;
            return true;
        }
        return false;
    }
    let total = 0, count = 0;
    for (const [u, v, w] of edges) {
        if (union(u, v)) {
            total += w;
            if (++count === V - 1) break;
        }
    }
    return total;
}`
    },
    notes: "Kruskal is an edge-based greedy algorithm. It is typically faster than Prim for sparse graphs where E << V^2."
  },
  {
    id: "graph_16",
    section: "graphs",
    order: 16,
    title: "Disjoint Set Union (DSU / Union-Find) with Path Compression & Rank",
    difficulty: "Medium",
    priority: "★★★",
    patterns: ["DSU", "Path Compression", "Union by Rank"],
    companies: ["Google", "Amazon", "Microsoft", "Meta", "Uber", "Apple"],
    leetcodeUrl: "https://leetcode.com/problems/redundant-connection/",
    videoUrl: "https://www.youtube.com/watch?v=aBxjDBC4M1U",
    visualizationType: "tree",
    description: "Design and implement the Disjoint Set Union (DSU) data structure supporting `find(x)` with path compression and `union(x, y)` with union by rank/size. Explain why the amortized time complexity per operation is inverse Ackermann function O(alpha(N)) ≈ O(1).",
    examples: [
      {
        input: "DSU dsu(5); dsu.union(0, 1); dsu.union(1, 2); dsu.find(0) == dsu.find(2);",
        output: "true",
        explanation: "0, 1, 2 are in the same set."
      },
      {
        input: "dsu.find(0) == dsu.find(3);",
        output: "false",
        explanation: "3 is not connected to component {0, 1, 2}."
      }
    ],
    bruteForce: {
      approach: "Naive tree representation without path compression or rank can degenerate into a linked list with O(N) find/union time.",
      timeComplexity: "O(N) per op",
      spaceComplexity: "O(N)"
    },
    optimized: {
      approach: "Combine Path Compression in `find()` (flattens tree structure so every node directly points to root) with Union by Rank/Size (attaches smaller tree under root of deeper tree).",
      timeComplexity: "O(alpha(N)) ≈ O(1) amortized",
      spaceComplexity: "O(N)"
    },
    solutions: {
      cpp: `class DSU {
    vector<int> parent, rank;
public:
    DSU(int n) {
        parent.resize(n);
        iota(parent.begin(), parent.end(), 0);
        rank.assign(n, 0);
    }
    int find(int i) {
        if (parent[i] == i) return i;
        return parent[i] = find(parent[i]); // Path compression
    }
    bool unite(int i, int j) {
        int root_i = find(i), root_j = find(j);
        if (root_i == root_j) return false; // already in same set
        if (rank[root_i] < rank[root_j]) swap(root_i, root_j);
        parent[root_j] = root_i;
        if (rank[root_i] == rank[root_j]) rank[root_i]++;
        return true;
    }
};`,
      java: `class DSU {
    private int[] parent;
    private int[] rank;

    public DSU(int n) {
        parent = new int[n];
        rank = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
    }
    public int find(int i) {
        if (parent[i] == i) return i;
        return parent[i] = find(parent[i]); // Path compression
    }
    public boolean union(int i, int j) {
        int root_i = find(i), root_j = find(j);
        if (root_i == root_j) return false;
        if (rank[root_i] < rank[root_j]) {
            int t = root_i; root_i = root_j; root_j = t;
        }
        parent[root_j] = root_i;
        if (rank[root_i] == rank[root_j]) rank[root_i]++;
        return true;
    }
}`,
      python: `class DSU:
    def __init__(self, n):
        self.parent = list(range(n))
        self.rank = [0] * n
        
    def find(self, i):
        if self.parent[i] == i: return i
        self.parent[i] = self.find(self.parent[i]) # Path compression
        return self.parent[i]
        
    def union(self, i, j):
        root_i, root_j = self.find(i), self.find(j)
        if root_i == root_j: return False
        if self.rank[root_i] < self.rank[root_j]:
            root_i, root_j = root_j, root_i
        self.parent[root_j] = root_i
        if self.rank[root_i] == self.rank[root_j]:
            self.rank[root_i] += 1
        return True`,
      javascript: `class DSU {
    constructor(n) {
        this.parent = Array.from({ length: n }, (_, i) => i);
        this.rank = new Array(n).fill(0);
    }
    find(i) {
        if (this.parent[i] === i) return i;
        return this.parent[i] = this.find(this.parent[i]);
    }
    union(i, j) {
        let r1 = this.find(i), r2 = this.find(j);
        if (r1 === r2) return false;
        if (this.rank[r1] < this.rank[r2]) [r1, r2] = [r2, r1];
        this.parent[r2] = r1;
        if (this.rank[r1] === this.rank[r2]) this.rank[r1]++;
        return true;
    }
}`
    },
    notes: "Inverse Ackermann function alpha(N) is less than 4 for any practical input N <= 10^80 (atoms in the universe). Thus operations run in virtually constant time O(1)!"
  }
];

const fileContent = `/**
 * Placement Preparation - Graphs (16 Questions)
 * Curated from "DSA Placement Preparation - Very Important Question Bank for Coding Interviews"
 */

const GRAPH_PROBLEMS = ${JSON.stringify(GRAPH_PROBLEMS, null, 2)};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { GRAPH_PROBLEMS };
}
`;

fs.writeFileSync(path.join(__dirname, '../js/data-graphs.js'), fileContent, 'utf-8');
console.log('Successfully wrote js/data-graphs.js with 16 questions!');

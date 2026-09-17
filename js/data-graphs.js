/**
 * Placement Preparation - Graphs (16 Questions)
 * Curated from "DSA Placement Preparation - Very Important Question Bank for Coding Interviews"
 */

const GRAPH_PROBLEMS = [
  {
    "id": "graph_1",
    "section": "graphs",
    "order": 1,
    "title": "Graph Representation (Adjacency Matrix & Adjacency List)",
    "difficulty": "Easy",
    "priority": "★★★",
    "patterns": [
      "Graph Representation",
      "Adjacency Matrix",
      "Adjacency List"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Flipkart",
      "TCS"
    ],
    "leetcodeUrl": "https://practice.geeksforgeeks.org/problems/print-adjacency-list-1587115620/1",
    "videoUrl": "https://www.youtube.com/watch?v=3oI-34aPMWM",
    "visualizationType": "graph",
    "description": "Given the number of vertices `V` and a list of undirected edges `edges`, construct both an Adjacency Matrix and an Adjacency List representation of the graph. Explain time and space complexity trade-offs between Matrix and List.",
    "examples": [
      {
        "input": "V = 4, edges = [[0, 1], [0, 2], [1, 2], [2, 3]]",
        "output": "Adj List: 0->[1,2], 1->[0,2], 2->[0,1,3], 3->[2]",
        "explanation": "Vertices connected by edges are listed adjacent to each vertex."
      },
      {
        "input": "V = 3, edges = [[0, 1], [1, 2]]",
        "output": "Adj List: 0->[1], 1->[0,2], 2->[1]",
        "explanation": "Simple line path graph with 3 vertices."
      }
    ],
    "bruteForce": {
      "approach": "Adjacency Matrix of size V x V. Edge lookup is O(1), but memory is O(V^2), wasting space for sparse graphs.",
      "timeComplexity": "O(V^2) space, O(1) query",
      "spaceComplexity": "O(V^2)"
    },
    "optimized": {
      "approach": "Adjacency List: array/vector of lists. Only stores existing edges. Space is optimal O(V + 2E) for undirected graphs.",
      "timeComplexity": "O(V + E) building time",
      "spaceComplexity": "O(V + E)"
    },
    "solutions": {
      "cpp": "vector<vector<int>> printGraph(int V, vector<pair<int,int>>& edges) {\n    vector<vector<int>> adj(V);\n    for (auto& e : edges) {\n        adj[e.first].push_back(e.second);\n        adj[e.second].push_back(e.first);\n    }\n    return adj;\n}",
      "java": "public List<List<Integer>> printGraph(int V, int[][] edges) {\n    List<List<Integer>> adj = new ArrayList<>();\n    for (int i = 0; i < V; i++) adj.add(new ArrayList<>());\n    for (int[] e : edges) {\n        adj.get(e[0]).add(e[1]);\n        adj.get(e[1]).add(e[0]);\n    }\n    return adj;\n}",
      "python": "def build_graph(V, edges):\n    adj = {i: [] for i in range(V)}\n    for u, v in edges:\n        adj[u].append(v)\n        adj[v].append(u)\n    return adj",
      "javascript": "function buildGraph(V, edges) {\n    const adj = Array.from({ length: V }, () => []);\n    for (const [u, v] of edges) {\n        adj[u].push(v);\n        adj[v].push(u);\n    }\n    return adj;\n}"
    },
    "notes": "Adjacency Matrix is best for dense graphs where E ≈ V^2. Adjacency List is far superior for sparse graphs where E << V^2."
  },
  {
    "id": "graph_2",
    "section": "graphs",
    "order": 2,
    "title": "Breadth First Search (BFS) Traversal",
    "difficulty": "Easy",
    "priority": "★★★",
    "patterns": [
      "BFS",
      "Queue",
      "Level-Order"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Meta",
      "Samsung"
    ],
    "leetcodeUrl": "https://practice.geeksforgeeks.org/problems/bfs-traversal-of-graph/1",
    "videoUrl": "https://www.youtube.com/watch?v=-tgVpUgsQ5A",
    "visualizationType": "graph",
    "description": "Given a connected undirected graph represented by an adjacency list `adj`, perform a Breadth First Search (BFS) starting from vertex 0 and return the sequence of visited vertices.",
    "examples": [
      {
        "input": "V = 5, adj = [[1,2,3], [0], [0,4], [0], [2]]",
        "output": "[0, 1, 2, 3, 4]",
        "explanation": "Level 0: [0]. Level 1: [1, 2, 3]. Level 2: [4]."
      },
      {
        "input": "V = 4, adj = [[1,2], [0,2], [0,1,3], [2]]",
        "output": "[0, 1, 2, 3]",
        "explanation": "Start at 0, explore neighbors 1 and 2, then neighbor 3."
      }
    ],
    "bruteForce": {
      "approach": "Standard BFS explores neighbors level by level using a FIFO Queue.",
      "timeComplexity": "O(V + E)",
      "spaceComplexity": "O(V)"
    },
    "optimized": {
      "approach": "Use a Queue and boolean `visited` array. Mark start vertex as visited and push to queue. Pop front, record in result, and push all unvisited neighbors.",
      "timeComplexity": "O(V + E)",
      "spaceComplexity": "O(V)"
    },
    "solutions": {
      "cpp": "vector<int> bfsOfGraph(int V, vector<int> adj[]) {\n    vector<int> bfs;\n    vector<bool> vis(V, false);\n    queue<int> q;\n    q.push(0);\n    vis[0] = true;\n    while (!q.empty()) {\n        int u = q.front();\n        q.pop();\n        bfs.push_back(u);\n        for (int v : adj[u]) {\n            if (!vis[v]) {\n                vis[v] = true;\n                q.push(v);\n            }\n        }\n    }\n    return bfs;\n}",
      "java": "public ArrayList<Integer> bfsOfGraph(int V, ArrayList<ArrayList<Integer>> adj) {\n    ArrayList<Integer> bfs = new ArrayList<>();\n    boolean[] vis = new boolean[V];\n    Queue<Integer> q = new LinkedList<>();\n    q.add(0);\n    vis[0] = true;\n    while (!q.isEmpty()) {\n        int u = q.poll();\n        bfs.add(u);\n        for (int v : adj.get(u)) {\n            if (!vis[v]) {\n                vis[v] = true;\n                q.add(v);\n            }\n        }\n    }\n    return bfs;\n}",
      "python": "from collections import deque\n\ndef bfsOfGraph(V, adj):\n    bfs = []\n    vis = [False] * V\n    q = deque([0])\n    vis[0] = True\n    while q:\n        u = q.popleft()\n        bfs.append(u)\n        for v in adj[u]:\n            if not vis[v]:\n                vis[v] = True\n                q.append(v)\n    return bfs",
      "javascript": "function bfsOfGraph(V, adj) {\n    const bfs = [];\n    const vis = new Array(V).fill(false);\n    const q = [0];\n    vis[0] = true;\n    let head = 0;\n    while (head < q.length) {\n        const u = q[head++];\n        bfs.push(u);\n        for (const v of adj[u]) {\n            if (!vis[v]) {\n                vis[v] = true;\n                q.push(v);\n            }\n        }\n    }\n    return bfs;\n}"
    },
    "notes": "BFS always finds the shortest path in terms of edge count in unweighted graphs!"
  },
  {
    "id": "graph_3",
    "section": "graphs",
    "order": 3,
    "title": "Depth First Search (DFS) Traversal",
    "difficulty": "Easy",
    "priority": "★★★",
    "patterns": [
      "DFS",
      "Recursion",
      "Call Stack"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Adobe"
    ],
    "leetcodeUrl": "https://practice.geeksforgeeks.org/problems/depth-first-traversal-for-a-graph/1",
    "videoUrl": "https://www.youtube.com/watch?v=Qzf1a--rhp8",
    "visualizationType": "graph",
    "description": "Given a connected undirected graph represented by an adjacency list `adj`, perform a Depth First Search (DFS) starting from vertex 0 and return the traversal order.",
    "examples": [
      {
        "input": "V = 5, adj = [[2,3,1], [0], [0,4], [0], [2]]",
        "output": "[0, 2, 4, 3, 1]",
        "explanation": "Starting from 0, visit neighbor 2, then deep into 4, backtracks to 3, then 1."
      },
      {
        "input": "V = 4, adj = [[1,2], [0,2], [0,1,3], [2]]",
        "output": "[0, 1, 2, 3]",
        "explanation": "Traverses deepest path first before backtracking."
      }
    ],
    "bruteForce": {
      "approach": "Recursive DFS following each branch down to leaf nodes.",
      "timeComplexity": "O(V + E)",
      "spaceComplexity": "O(V) recursion stack"
    },
    "optimized": {
      "approach": "Recursive function `dfs(u)`: mark `u` visited, append `u` to result list, recursively call `dfs(v)` for all unvisited neighbors `v`.",
      "timeComplexity": "O(V + E)",
      "spaceComplexity": "O(V)"
    },
    "solutions": {
      "cpp": "void dfs(int u, vector<int> adj[], vector<bool>& vis, vector<int>& res) {\n    vis[u] = true;\n    res.push_back(u);\n    for (int v : adj[u]) {\n        if (!vis[v]) dfs(v, adj, vis, res);\n    }\n}\nvector<int> dfsOfGraph(int V, vector<int> adj[]) {\n    vector<int> res;\n    vector<bool> vis(V, false);\n    dfs(0, adj, vis, res);\n    return res;\n}",
      "java": "public class Solution {\n    private void dfs(int u, ArrayList<ArrayList<Integer>> adj, boolean[] vis, ArrayList<Integer> res) {\n        vis[u] = true;\n        res.add(u);\n        for (int v : adj.get(u)) {\n            if (!vis[v]) dfs(v, adj, vis, res);\n        }\n    }\n    public ArrayList<Integer> dfsOfGraph(int V, ArrayList<ArrayList<Integer>> adj) {\n        ArrayList<Integer> res = new ArrayList<>();\n        boolean[] vis = new boolean[V];\n        dfs(0, adj, vis, res);\n        return res;\n    }\n}",
      "python": "def dfsOfGraph(V, adj):\n    res = []\n    vis = [False] * V\n    def dfs(u):\n        vis[u] = True\n        res.append(u)\n        for v in adj[u]:\n            if not vis[v]:\n                dfs(v)\n    dfs(0)\n    return res",
      "javascript": "function dfsOfGraph(V, adj) {\n    const res = [];\n    const vis = new Array(V).fill(false);\n    function dfs(u) {\n        vis[u] = true;\n        res.push(u);\n        for (const v of adj[u]) {\n            if (!vis[v]) dfs(v);\n        }\n    }\n    dfs(0);\n    return res;\n}"
    },
    "notes": "DFS is the backbone of connected components, topological sort, cycle detection, and strongly connected components (Kosaraju/Tarjan)."
  },
  {
    "id": "graph_4",
    "section": "graphs",
    "order": 4,
    "title": "Detect Cycle in an Undirected Graph (BFS & DFS)",
    "difficulty": "Medium",
    "priority": "★★★",
    "patterns": [
      "Cycle Detection",
      "Parent Tracking",
      "BFS",
      "DFS"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Samsung",
      "Paytm",
      "Flipkart"
    ],
    "leetcodeUrl": "https://practice.geeksforgeeks.org/problems/detect-cycle-in-an-undirected-graph/1",
    "videoUrl": "https://www.youtube.com/watch?v=BPlrALf1LDU",
    "visualizationType": "graph",
    "description": "Given an undirected graph with `V` vertices and `E` edges, determine whether the graph contains any cycle. Explain both DFS (with parent pointer) and BFS approaches.",
    "examples": [
      {
        "input": "V = 5, E = 5, adj = [[1], [0,2,4], [1,3], [2,4], [1,3]]",
        "output": "true",
        "explanation": "1-2-3-4-1 forms a cycle."
      },
      {
        "input": "V = 4, E = 3, adj = [[1], [0,2], [1,3], [2]]",
        "output": "false",
        "explanation": "Graph is a straight line tree with no cycles."
      }
    ],
    "bruteForce": {
      "approach": "Remove each edge and check if vertices remain connected.",
      "timeComplexity": "O(E * (V + E))",
      "spaceComplexity": "O(V)"
    },
    "optimized": {
      "approach": "Run DFS or BFS tracking the `parent` of each node. If we encounter an already visited neighbor `v` that is NOT the parent of current node `u`, then a cycle exists!",
      "timeComplexity": "O(V + E)",
      "spaceComplexity": "O(V)"
    },
    "solutions": {
      "cpp": "bool dfs(int u, int p, vector<int> adj[], vector<bool>& vis) {\n    vis[u] = true;\n    for (int v : adj[u]) {\n        if (!vis[v]) {\n            if (dfs(v, u, adj, vis)) return true;\n        } else if (v != p) {\n            return true;\n        }\n    }\n    return false;\n}\nbool isCycle(int V, vector<int> adj[]) {\n    vector<bool> vis(V, false);\n    for (int i = 0; i < V; i++) {\n        if (!vis[i]) {\n            if (dfs(i, -1, adj, vis)) return true;\n        }\n    }\n    return false;\n}",
      "java": "public boolean isCycle(int V, ArrayList<ArrayList<Integer>> adj) {\n    boolean[] vis = new boolean[V];\n    for (int i = 0; i < V; i++) {\n        if (!vis[i]) {\n            if (dfs(i, -1, adj, vis)) return true;\n        }\n    }\n    return false;\n}\nprivate boolean dfs(int u, int p, ArrayList<ArrayList<Integer>> adj, boolean[] vis) {\n    vis[u] = true;\n    for (int v : adj.get(u)) {\n        if (!vis[v]) {\n            if (dfs(v, u, adj, vis)) return true;\n        } else if (v != p) return true;\n    }\n    return false;\n}",
      "python": "def isCycle(V, adj):\n    vis = [False] * V\n    def dfs(u, p):\n        vis[u] = True\n        for v in adj[u]:\n            if not vis[v]:\n                if dfs(v, u): return True\n            elif v != p:\n                return True\n        return False\n    for i in range(V):\n        if not vis[i]:\n            if dfs(i, -1): return True\n    return False",
      "javascript": "function isCycle(V, adj) {\n    const vis = new Array(V).fill(false);\n    function dfs(u, p) {\n        vis[u] = true;\n        for (const v of adj[u]) {\n            if (!vis[v]) {\n                if (dfs(v, u)) return true;\n            } else if (v !== p) {\n                return true;\n            }\n        }\n        return false;\n    }\n    for (let i = 0; i < V; i++) {\n        if (!vis[i]) {\n            if (dfs(i, -1)) return true;\n        }\n    }\n    return false;\n}"
    },
    "notes": "Remember: checking `v != parent` is essential because in undirected graphs, every edge (u, v) is bi-directional."
  },
  {
    "id": "graph_5",
    "section": "graphs",
    "order": 5,
    "title": "Detect Cycle in a Directed Graph (DFS & Kahn's BFS)",
    "difficulty": "Medium",
    "priority": "★★★",
    "patterns": [
      "Recursion Stack State",
      "Topological Sort",
      "Kahn's Algorithm"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Uber",
      "Goldman Sachs"
    ],
    "leetcodeUrl": "https://practice.geeksforgeeks.org/problems/detect-cycle-in-a-directed-graph/1",
    "videoUrl": "https://www.youtube.com/watch?v=9twcmtQj4DU",
    "visualizationType": "graph",
    "description": "Given a directed graph with `V` vertices and `E` edges, determine whether it contains a cycle. Explain both DFS using an active recursion stack array (`pathVis`) and BFS using Kahn's algorithm (indegree count).",
    "examples": [
      {
        "input": "V = 4, adj = [[1], [2], [3], [1]]",
        "output": "true",
        "explanation": "Cycle exists: 1 -> 2 -> 3 -> 1."
      },
      {
        "input": "V = 3, adj = [[1], [2], []]",
        "output": "false",
        "explanation": "Directed acyclic path: 0 -> 1 -> 2."
      }
    ],
    "bruteForce": {
      "approach": "Explore all possible simple paths from each node.",
      "timeComplexity": "O(V!)",
      "spaceComplexity": "O(V)"
    },
    "optimized": {
      "approach": "Kahn's BFS: Calculate in-degrees for all nodes. Push nodes with in-degree 0 to queue. Repeatedly dequeue, increment `count`, and decrement in-degree of neighbors. If count != V at the end, a cycle exists!",
      "timeComplexity": "O(V + E)",
      "spaceComplexity": "O(V)"
    },
    "solutions": {
      "cpp": "bool isCyclic(int V, vector<int> adj[]) {\n    vector<int> inDegree(V, 0);\n    for (int u = 0; u < V; u++) {\n        for (int v : adj[u]) inDegree[v]++;\n    }\n    queue<int> q;\n    for (int i = 0; i < V; i++) {\n        if (inDegree[i] == 0) q.push(i);\n    }\n    int count = 0;\n    while (!q.empty()) {\n        int u = q.front(); q.pop();\n        count++;\n        for (int v : adj[u]) {\n            if (--inDegree[v] == 0) q.push(v);\n        }\n    }\n    return count != V;\n}",
      "java": "public boolean isCyclic(int V, ArrayList<ArrayList<Integer>> adj) {\n    int[] inDegree = new int[V];\n    for (int u = 0; u < V; u++) {\n        for (int v : adj.get(u)) inDegree[v]++;\n    }\n    Queue<Integer> q = new LinkedList<>();\n    for (int i = 0; i < V; i++) {\n        if (inDegree[i] == 0) q.offer(i);\n    }\n    int count = 0;\n    while (!q.isEmpty()) {\n        int u = q.poll();\n        count++;\n        for (int v : adj.get(u)) {\n            if (--inDegree[v] == 0) q.offer(v);\n        }\n    }\n    return count != V;\n}",
      "python": "from collections import deque\n\ndef isCyclic(V, adj):\n    in_degree = [0] * V\n    for u in range(V):\n        for v in adj[u]:\n            in_degree[v] += 1\n    q = deque([i for i in range(V) if in_degree[i] == 0])\n    count = 0\n    while q:\n        u = q.popleft()\n        count += 1\n        for v in adj[u]:\n            in_degree[v] -= 1\n            if in_degree[v] == 0:\n                q.append(v)\n    return count != V",
      "javascript": "function isCyclic(V, adj) {\n    const inDegree = new Array(V).fill(0);\n    for (let u = 0; u < V; u++) {\n        for (const v of adj[u]) inDegree[v]++;\n    }\n    const q = [];\n    for (let i = 0; i < V; i++) {\n        if (inDegree[i] === 0) q.push(i);\n    }\n    let count = 0, head = 0;\n    while (head < q.length) {\n        const u = q[head++];\n        count++;\n        for (const v of adj[u]) {\n            inDegree[v]--;\n            if (inDegree[v] === 0) q.push(v);\n        }\n    }\n    return count !== V;\n}"
    },
    "notes": "Topological sorting can ONLY be performed on Directed Acyclic Graphs (DAGs). If topological sort cannot process all V nodes, the graph is cyclic."
  },
  {
    "id": "graph_6",
    "section": "graphs",
    "order": 6,
    "title": "Number of Connected Components",
    "difficulty": "Medium",
    "priority": "★★★",
    "patterns": [
      "Connected Components",
      "BFS/DFS",
      "Disjoint Set Union"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "LinkedIn"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/",
    "videoUrl": "https://www.youtube.com/watch?v=8f1XPm4WOUc",
    "visualizationType": "graph",
    "description": "You have a graph of `n` nodes labeled from `0` to `n - 1`. You are given an integer `n` and an array `edges` where `edges[i] = [a_i, b_i]` indicates that there is an edge between `a_i` and `b_i` in the graph. Return the number of connected components in the graph.",
    "examples": [
      {
        "input": "n = 5, edges = [[0,1],[1,2],[3,4]]",
        "output": "2",
        "explanation": "Component 1: {0, 1, 2}. Component 2: {3, 4}."
      },
      {
        "input": "n = 5, edges = [[0,1],[1,2],[2,3],[3,4]]",
        "output": "1",
        "explanation": "All nodes form a single connected component."
      }
    ],
    "bruteForce": {
      "approach": "Run BFS/DFS from each node, incrementing component counter.",
      "timeComplexity": "O(V + E)",
      "spaceComplexity": "O(V + E)"
    },
    "optimized": {
      "approach": "Iterate from node 0 to n - 1. If node is unvisited, launch a BFS/DFS traversal that visits every node in its component, and increment `count` by 1.",
      "timeComplexity": "O(V + E)",
      "spaceComplexity": "O(V + E)"
    },
    "solutions": {
      "cpp": "int countComponents(int n, vector<vector<int>>& edges) {\n    vector<vector<int>> adj(n);\n    for (auto& e : edges) {\n        adj[e[0]].push_back(e[1]);\n        adj[e[1]].push_back(e[0]);\n    }\n    vector<bool> vis(n, false);\n    int count = 0;\n    for (int i = 0; i < n; i++) {\n        if (!vis[i]) {\n            count++;\n            queue<int> q;\n            q.push(i);\n            vis[i] = true;\n            while (!q.empty()) {\n                int u = q.front(); q.pop();\n                for (int v : adj[u]) {\n                    if (!vis[v]) {\n                        vis[v] = true;\n                        q.push(v);\n                    }\n                }\n            }\n        }\n    }\n    return count;\n}",
      "java": "public int countComponents(int n, int[][] edges) {\n    List<List<Integer>> adj = new ArrayList<>();\n    for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n    for (int[] e : edges) {\n        adj.get(e[0]).add(e[1]);\n        adj.get(e[1]).add(e[0]);\n    }\n    boolean[] vis = new boolean[n];\n    int count = 0;\n    for (int i = 0; i < n; i++) {\n        if (!vis[i]) {\n            count++;\n            dfs(i, adj, vis);\n        }\n    }\n    return count;\n}\nprivate void dfs(int u, List<List<Integer>> adj, boolean[] vis) {\n    vis[u] = true;\n    for (int v : adj.get(u)) {\n        if (!vis[v]) dfs(v, adj, vis);\n    }\n}",
      "python": "def countComponents(n, edges):\n    adj = [[] for _ in range(n)]\n    for u, v in edges:\n        adj[u].append(v)\n        adj[v].append(u)\n    vis = [False] * n\n    count = 0\n    for i in range(n):\n        if not vis[i]:\n            count += 1\n            stack = [i]\n            vis[i] = True\n            while stack:\n                u = stack.pop()\n                for v in adj[u]:\n                    if not vis[v]:\n                        vis[v] = True\n                        stack.append(v)\n    return count",
      "javascript": "function countComponents(n, edges) {\n    const adj = Array.from({ length: n }, () => []);\n    for (const [u, v] of edges) {\n        adj[u].push(v);\n        adj[v].push(u);\n    }\n    const vis = new Array(n).fill(false);\n    let count = 0;\n    for (let i = 0; i < n; i++) {\n        if (!vis[i]) {\n            count++;\n            const q = [i];\n            vis[i] = true;\n            let head = 0;\n            while (head < q.length) {\n                const u = q[head++];\n                for (const v of adj[u]) {\n                    if (!vis[v]) {\n                        vis[v] = true;\n                        q.push(v);\n                    }\n                }\n            }\n        }\n    }\n    return count;\n}"
    },
    "notes": "Can also be solved using Disjoint Set Union (DSU) in O(E * alpha(V)) time starting with n components and decrementing on each successful union."
  },
  {
    "id": "graph_7",
    "section": "graphs",
    "order": 7,
    "title": "Number of Islands",
    "difficulty": "Medium",
    "priority": "★★★",
    "patterns": [
      "Grid BFS/DFS",
      "Connected Components",
      "Matrix"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Meta",
      "Bloomberg"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/number-of-islands/",
    "videoUrl": "https://www.youtube.com/watch?v=pV2kpPD66nE",
    "visualizationType": "grid",
    "description": "Given an `m x n` 2D binary grid `grid` which represents a map of `'1'`s (land) and `'0'`s (water), return the number of islands. An island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically.",
    "examples": [
      {
        "input": "grid = [\n  [\"1\",\"1\",\"1\",\"1\",\"0\"],\n  [\"1\",\"1\",\"0\",\"1\",\"0\"],\n  [\"1\",\"1\",\"0\",\"0\",\"0\"],\n  [\"0\",\"0\",\"0\",\"0\",\"0\"]\n]",
        "output": "1",
        "explanation": "All connected '1's form a single large island."
      },
      {
        "input": "grid = [\n  [\"1\",\"1\",\"0\",\"0\",\"0\"],\n  [\"1\",\"1\",\"0\",\"0\",\"0\"],\n  [\"0\",\"0\",\"1\",\"0\",\"0\"],\n  [\"0\",\"0\",\"0\",\"1\",\"1\"]\n]",
        "output": "3",
        "explanation": "Three separate disjoint land masses."
      }
    ],
    "bruteForce": {
      "approach": "Scan all cells, run DFS to mark visited cells in-place.",
      "timeComplexity": "O(M * N)",
      "spaceComplexity": "O(M * N)"
    },
    "optimized": {
      "approach": "Iterate over each cell (r, c). When `'1'` is found, increment island count and sink the island by flooding all 4-directionally adjacent `'1'`s to `'0'` (or marking visited).",
      "timeComplexity": "O(M * N)",
      "spaceComplexity": "O(M * N) worst case recursion stack"
    },
    "solutions": {
      "cpp": "void dfs(vector<vector<char>>& grid, int r, int c) {\n    if (r < 0 || c < 0 || r >= grid.size() || c >= grid[0].size() || grid[r][c] != '1') return;\n    grid[r][c] = '0';\n    dfs(grid, r + 1, c);\n    dfs(grid, r - 1, c);\n    dfs(grid, r, c + 1);\n    dfs(grid, r, c - 1);\n}\nint numIslands(vector<vector<char>>& grid) {\n    int count = 0;\n    for (int r = 0; r < grid.size(); r++) {\n        for (int c = 0; c < grid[0].size(); c++) {\n            if (grid[r][c] == '1') {\n                count++;\n                dfs(grid, r, c);\n            }\n        }\n    }\n    return count;\n}",
      "java": "public int numIslands(char[][] grid) {\n    int count = 0;\n    for (int r = 0; r < grid.length; r++) {\n        for (int c = 0; c < grid[0].length; c++) {\n            if (grid[r][c] == '1') {\n                count++;\n                dfs(grid, r, c);\n            }\n        }\n    }\n    return count;\n}\nprivate void dfs(char[][] grid, int r, int c) {\n    if (r < 0 || c < 0 || r >= grid.length || c >= grid[0].length || grid[r][c] != '1') return;\n    grid[r][c] = '0';\n    dfs(grid, r + 1, c);\n    dfs(grid, r - 1, c);\n    dfs(grid, r, c + 1);\n    dfs(grid, r, c - 1);\n}",
      "python": "def numIslands(grid):\n    if not grid: return 0\n    m, n = len(grid), len(grid[0])\n    count = 0\n    \n    def dfs(r, c):\n        if r < 0 or c < 0 or r >= m or c >= n or grid[r][c] != '1':\n            return\n        grid[r][c] = '0'\n        dfs(r + 1, c)\n        dfs(r - 1, c)\n        dfs(r, c + 1)\n        dfs(r, c - 1)\n        \n    for r in range(m):\n        for c in range(n):\n            if grid[r][c] == '1':\n                count += 1\n                dfs(r, c)\n    return count",
      "javascript": "function numIslands(grid) {\n    if (!grid || grid.length === 0) return 0;\n    const m = grid.length, n = grid[0].length;\n    let count = 0;\n    \n    function dfs(r, c) {\n        if (r < 0 || c < 0 || r >= m || c >= n || grid[r][c] !== '1') return;\n        grid[r][c] = '0';\n        dfs(r + 1, c);\n        dfs(r - 1, c);\n        dfs(r, c + 1);\n        dfs(r, c - 1);\n    }\n    \n    for (let r = 0; r < m; r++) {\n        for (let c = 0; c < n; c++) {\n            if (grid[r][c] === '1') {\n                count++;\n                dfs(r, c);\n            }\n        }\n    }\n    return count;\n}"
    },
    "notes": "Modifying the input grid directly to '0' saves O(M*N) extra space for a visited matrix. Always ask the interviewer if mutating input is allowed!"
  },
  {
    "id": "graph_8",
    "section": "graphs",
    "order": 8,
    "title": "Shortest Path in an Unweighted Graph (BFS)",
    "difficulty": "Medium",
    "priority": "★★★",
    "patterns": [
      "BFS",
      "Shortest Path",
      "Queue"
    ],
    "companies": [
      "Amazon",
      "Google",
      "Flipkart",
      "Uber"
    ],
    "leetcodeUrl": "https://practice.geeksforgeeks.org/problems/shortest-path-in-undirected-graph-having-unit-distance/1",
    "videoUrl": "https://www.youtube.com/watch?v=C4gHSBRNq24",
    "visualizationType": "graph",
    "description": "You are given an undirected graph with `N` nodes and unit weights (each edge weight = 1). Find the shortest path distance from a given source node `src` to all other nodes in the graph. If a node is unreachable, return -1.",
    "examples": [
      {
        "input": "N = 9, edges = [[0,1],[0,3],[1,2],[3,4],[4,5],[2,6],[5,6],[6,7],[7,8]], src = 0",
        "output": "[0, 1, 2, 1, 2, 3, 3, 4, 5]",
        "explanation": "Shortest distances from node 0 to each vertex."
      },
      {
        "input": "N = 4, edges = [[0,1],[1,2]], src = 0",
        "output": "[0, 1, 2, -1]",
        "explanation": "Node 3 has no edges, distance is -1."
      }
    ],
    "bruteForce": {
      "approach": "DFS to explore all paths and find minimum distance.",
      "timeComplexity": "O(V!) in cyclic graphs",
      "spaceComplexity": "O(V)"
    },
    "optimized": {
      "approach": "Standard BFS: initialize `dist` array to infinity (-1). Set `dist[src] = 0` and push `src` to queue. For each popped node `u`, update `dist[v] = dist[u] + 1` for each unvisited neighbor `v` and push `v` to queue.",
      "timeComplexity": "O(V + E)",
      "spaceComplexity": "O(V)"
    },
    "solutions": {
      "cpp": "vector<int> shortestPath(vector<vector<int>>& edges, int N, int M, int src) {\n    vector<vector<int>> adj(N);\n    for (auto& e : edges) {\n        adj[e[0]].push_back(e[1]);\n        adj[e[1]].push_back(e[0]);\n    }\n    vector<int> dist(N, -1);\n    queue<int> q;\n    dist[src] = 0;\n    q.push(src);\n    while (!q.empty()) {\n        int u = q.front(); q.pop();\n        for (int v : adj[u]) {\n            if (dist[v] == -1) {\n                dist[v] = dist[u] + 1;\n                q.push(v);\n            }\n        }\n    }\n    return dist;\n}",
      "java": "public int[] shortestPath(int[][] edges, int n, int m, int src) {\n    List<List<Integer>> adj = new ArrayList<>();\n    for (int i = 0; i < n; i++) adj.add(new ArrayList<>());\n    for (int[] e : edges) {\n        adj.get(e[0]).add(e[1]);\n        adj.get(e[1]).add(e[0]);\n    }\n    int[] dist = new int[n];\n    Arrays.fill(dist, -1);\n    Queue<Integer> q = new LinkedList<>();\n    dist[src] = 0;\n    q.offer(src);\n    while (!q.isEmpty()) {\n        int u = q.poll();\n        for (int v : adj.get(u)) {\n            if (dist[v] == -1) {\n                dist[v] = dist[u] + 1;\n                q.offer(v);\n            }\n        }\n    }\n    return dist;\n}",
      "python": "from collections import deque\n\ndef shortestPath(edges, N, src):\n    adj = [[] for _ in range(N)]\n    for u, v in edges:\n        adj[u].append(v)\n        adj[v].append(u)\n    dist = [-1] * N\n    dist[src] = 0\n    q = deque([src])\n    while q:\n        u = q.popleft()\n        for v in adj[u]:\n            if dist[v] == -1:\n                dist[v] = dist[u] + 1\n                q.append(v)\n    return dist",
      "javascript": "function shortestPath(edges, N, src) {\n    const adj = Array.from({ length: N }, () => []);\n    for (const [u, v] of edges) {\n        adj[u].push(v);\n        adj[v].push(u);\n    }\n    const dist = new Array(N).fill(-1);\n    dist[src] = 0;\n    const q = [src];\n    let head = 0;\n    while (head < q.length) {\n        const u = q[head++];\n        for (const v of adj[u]) {\n            if (dist[v] === -1) {\n                dist[v] = dist[u] + 1;\n                q.push(v);\n            }\n        }\n    }\n    return dist;\n}"
    },
    "notes": "When edge weights are uniform (1), Dijkstra reduces directly to simple BFS."
  },
  {
    "id": "graph_9",
    "section": "graphs",
    "order": 9,
    "title": "Dijkstra's Algorithm (Shortest Path in Weighted Graph)",
    "difficulty": "Medium",
    "priority": "★★★",
    "patterns": [
      "Greedy",
      "Min-Heap",
      "Single Source Shortest Path"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta",
      "Uber",
      "Apple"
    ],
    "leetcodeUrl": "https://practice.geeksforgeeks.org/problems/implementing-dijkstra-set-1-adjacency-matrix/1",
    "videoUrl": "https://www.youtube.com/watch?v=V6H1qAeB-l4",
    "visualizationType": "graph",
    "description": "Given a weighted, undirected and connected graph of `V` vertices and an adjacency list where `adj[i]` contains pairs `(vertex, weight)`. Find the shortest distance from the source vertex `S` to all other vertices. Edge weights are non-negative.",
    "examples": [
      {
        "input": "V = 3, adj = [[[1, 1], [2, 6]], [[2, 3]], []], S = 0",
        "output": "[0, 1, 4]",
        "explanation": "Shortest path to 0 is 0. To 1 is 1 (0->1). To 2 is 4 (0->1->2 with 1+3=4)."
      },
      {
        "input": "V = 2, adj = [[[1, 9]], []], S = 0",
        "output": "[0, 9]",
        "explanation": "Direct edge from 0 to 1 with weight 9."
      }
    ],
    "bruteForce": {
      "approach": "Using a simple distance array without priority queue: each step takes O(V) to find minimum distance node.",
      "timeComplexity": "O(V^2)",
      "spaceComplexity": "O(V)"
    },
    "optimized": {
      "approach": "Use a Min-Priority Queue of pairs `(dist, node)`. Extract node with minimum tentative distance. Relax all its outgoing edges. If `dist[u] + weight < dist[v]`, update `dist[v]` and push `(dist[v], v)` into PQ.",
      "timeComplexity": "O((V + E) log V)",
      "spaceComplexity": "O(V + E)"
    },
    "solutions": {
      "cpp": "vector<int> dijkstra(int V, vector<vector<int>> adj[], int S) {\n    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> pq;\n    vector<int> dist(V, 1e9);\n    dist[S] = 0;\n    pq.push({0, S});\n    while (!pq.empty()) {\n        int d = pq.top().first;\n        int u = pq.top().second;\n        pq.pop();\n        if (d > dist[u]) continue;\n        for (auto& edge : adj[u]) {\n            int v = edge[0];\n            int w = edge[1];\n            if (dist[u] + w < dist[v]) {\n                dist[v] = dist[u] + w;\n                pq.push({dist[v], v});\n            }\n        }\n    }\n    return dist;\n}",
      "java": "public int[] dijkstra(int V, ArrayList<ArrayList<ArrayList<Integer>>> adj, int S) {\n    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);\n    int[] dist = new int[V];\n    Arrays.fill(dist, Integer.MAX_VALUE);\n    dist[S] = 0;\n    pq.offer(new int[]{0, S});\n    while (!pq.isEmpty()) {\n        int[] top = pq.poll();\n        int d = top[0], u = top[1];\n        if (d > dist[u]) continue;\n        for (ArrayList<Integer> edge : adj.get(u)) {\n            int v = edge.get(0), w = edge.get(1);\n            if (dist[u] + w < dist[v]) {\n                dist[v] = dist[u] + w;\n                pq.offer(new int[]{dist[v], v});\n            }\n        }\n    }\n    return dist;\n}",
      "python": "import heapq\n\ndef dijkstra(V, adj, S):\n    dist = [float('inf')] * V\n    dist[S] = 0\n    pq = [(0, S)]\n    while pq:\n        d, u = heapq.heappop(pq)\n        if d > dist[u]: continue\n        for v, w in adj[u]:\n            if dist[u] + w < dist[v]:\n                dist[v] = dist[u] + w\n                heapq.heappush(pq, (dist[v], v))\n    return dist",
      "javascript": "function dijkstra(V, adj, S) {\n    const dist = new Array(V).fill(Infinity);\n    dist[S] = 0;\n    // Simple priority list simulation\n    const pq = [[0, S]];\n    while (pq.length > 0) {\n        pq.sort((a, b) => a[0] - b[0]);\n        const [d, u] = pq.shift();\n        if (d > dist[u]) continue;\n        for (const [v, w] of adj[u]) {\n            if (dist[u] + w < dist[v]) {\n                dist[v] = dist[u] + w;\n                pq.push([dist[v], v]);\n            }\n        }\n    }\n    return dist;\n}"
    },
    "notes": "Dijkstra DOES NOT work with negative edge weights! It can fall into infinite loops or produce wrong shortest paths when negative cycles or negative edges are present. For negative weights, use Bellman-Ford."
  },
  {
    "id": "graph_10",
    "section": "graphs",
    "order": 10,
    "title": "Bellman-Ford Algorithm (Handles Negative Weights & Detects Negative Cycles)",
    "difficulty": "Medium",
    "priority": "★★★",
    "patterns": [
      "Dynamic Programming",
      "Relaxation",
      "Negative Cycles"
    ],
    "companies": [
      "Microsoft",
      "Google",
      "Amazon",
      "Directi"
    ],
    "leetcodeUrl": "https://practice.geeksforgeeks.org/problems/distance-from-the-source-bellman-ford-algorithm/1",
    "videoUrl": "https://www.youtube.com/watch?v=0vVofAhAYjc",
    "visualizationType": "graph",
    "description": "Given a weighted and directed graph of `V` vertices and `edges`, find the shortest distance from vertex `S` to all other vertices. Unlike Dijkstra, Bellman-Ford correctly handles negative edge weights. If a negative weight cycle is detected, return `[-1]`.",
    "examples": [
      {
        "input": "V = 3, edges = [[0,1,5], [1,0,3], [1,2,-1], [2,0,1]], S = 2",
        "output": "[1, 6, 0]",
        "explanation": "Shortest distances from source node 2 computed properly despite negative weight."
      },
      {
        "input": "V = 2, edges = [[0,1,-5], [1,0,-2]], S = 0",
        "output": "[-1]",
        "explanation": "Cycle 0->1->0 has weight -7 < 0 (negative weight cycle)."
      }
    ],
    "bruteForce": {
      "approach": "Explore all V! permutations of paths.",
      "timeComplexity": "O(V!)",
      "spaceComplexity": "O(V)"
    },
    "optimized": {
      "approach": "Relax all E edges V - 1 times. After V - 1 relaxations, shortest paths are guaranteed. Run a V-th relaxation check: if any distance can still be reduced, a negative weight cycle exists!",
      "timeComplexity": "O(V * E)",
      "spaceComplexity": "O(V)"
    },
    "solutions": {
      "cpp": "vector<int> bellmanFord(int V, vector<vector<int>>& edges, int S) {\n    vector<int> dist(V, 1e8);\n    dist[S] = 0;\n    for (int i = 0; i < V - 1; i++) {\n        for (auto& e : edges) {\n            int u = e[0], v = e[1], w = e[2];\n            if (dist[u] != 1e8 && dist[u] + w < dist[v]) {\n                dist[v] = dist[u] + w;\n            }\n        }\n    }\n    // Check for negative cycle\n    for (auto& e : edges) {\n        int u = e[0], v = e[1], w = e[2];\n        if (dist[u] != 1e8 && dist[u] + w < dist[v]) {\n            return {-1}; // Negative cycle detected\n        }\n    }\n    return dist;\n}",
      "java": "public int[] bellmanFord(int V, int[][] edges, int S) {\n    int[] dist = new int[V];\n    Arrays.fill(dist, 100000000);\n    dist[S] = 0;\n    for (int i = 0; i < V - 1; i++) {\n        for (int[] e : edges) {\n            int u = e[0], v = e[1], w = e[2];\n            if (dist[u] != 100000000 && dist[u] + w < dist[v]) {\n                dist[v] = dist[u] + w;\n            }\n        }\n    }\n    for (int[] e : edges) {\n        int u = e[0], v = e[1], w = e[2];\n        if (dist[u] != 100000000 && dist[u] + w < dist[v]) {\n            return new int[]{-1};\n        }\n    }\n    return dist;\n}",
      "python": "def bellmanFord(V, edges, S):\n    dist = [float('inf')] * V\n    dist[S] = 0\n    for _ in range(V - 1):\n        for u, v, w in edges:\n            if dist[u] != float('inf') and dist[u] + w < dist[v]:\n                dist[v] = dist[u] + w\n    for u, v, w in edges:\n        if dist[u] != float('inf') and dist[u] + w < dist[v]:\n            return [-1]\n    return dist",
      "javascript": "function bellmanFord(V, edges, S) {\n    const dist = new Array(V).fill(1e8);\n    dist[S] = 0;\n    for (let i = 0; i < V - 1; i++) {\n        for (const [u, v, w] of edges) {\n            if (dist[u] !== 1e8 && dist[u] + w < dist[v]) {\n                dist[v] = dist[u] + w;\n            }\n        }\n    }\n    for (const [u, v, w] of edges) {\n        if (dist[u] !== 1e8 && dist[u] + w < dist[v]) {\n            return [-1];\n        }\n    }\n    return dist;\n}"
    },
    "notes": "Why V - 1 relaxations? In a graph of V vertices, the longest simple path without cycles has at most V - 1 edges. Each round of relaxation propagates distances by at least 1 edge length."
  },
  {
    "id": "graph_11",
    "section": "graphs",
    "order": 11,
    "title": "Floyd-Warshall Algorithm (All-Pairs Shortest Path)",
    "difficulty": "Medium",
    "priority": "★★★",
    "patterns": [
      "Dynamic Programming",
      "All-Pairs Shortest Path",
      "Matrix"
    ],
    "companies": [
      "Google",
      "Microsoft",
      "Samsung",
      "Adobe"
    ],
    "leetcodeUrl": "https://practice.geeksforgeeks.org/problems/implementing-floyd-warshall2042/1",
    "videoUrl": "https://www.youtube.com/watch?v=YbY8455bJZk",
    "visualizationType": "grid",
    "description": "Given a weighted directed graph represented as an adjacency matrix `matrix`, find the shortest distance between every pair of vertices. If vertex `j` is unreachable from `i`, `matrix[i][j]` is -1. Update the matrix in-place. If there is a negative cycle, `matrix[i][i] < 0` for some vertex `i`.",
    "examples": [
      {
        "input": "matrix = [\n  [0, 2, -1, -1],\n  [1, 0, 3, -1],\n  [-1, -1, 0, -1],\n  [3, 5, 4, 0]\n]",
        "output": "Shortest path matrix for all (i, j) pairs",
        "explanation": "Finds shortest distances considering every vertex k as an intermediate node."
      },
      {
        "input": "matrix = [[0, 25], [-1, 0]]",
        "output": "[[0, 25], [-1, 0]]",
        "explanation": "Direct distance is already the shortest."
      }
    ],
    "bruteForce": {
      "approach": "Run Dijkstra from every vertex: O(V * (V + E) log V). Does not work with negative edges.",
      "timeComplexity": "O(V^3 log V)",
      "spaceComplexity": "O(V^2)"
    },
    "optimized": {
      "approach": "Dynamic programming DP[i][j] = min(DP[i][j], DP[i][k] + DP[k][j]) for intermediate vertex k from 0 to V - 1.",
      "timeComplexity": "O(V^3)",
      "spaceComplexity": "O(1) in-place matrix"
    },
    "solutions": {
      "cpp": "void shortest_distance(vector<vector<int>>& matrix) {\n    int n = matrix.size();\n    for (int i = 0; i < n; i++) {\n        for (int j = 0; j < n; j++) {\n            if (matrix[i][j] == -1) matrix[i][j] = 1e9;\n            if (i == j) matrix[i][j] = 0;\n        }\n    }\n    for (int k = 0; k < n; k++) {\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < n; j++) {\n                if (matrix[i][k] != 1e9 && matrix[k][j] != 1e9) {\n                    matrix[i][j] = min(matrix[i][j], matrix[i][k] + matrix[k][j]);\n                }\n            }\n        }\n    }\n    for (int i = 0; i < n; i++) {\n        for (int j = 0; j < n; j++) {\n            if (matrix[i][j] == 1e9) matrix[i][j] = -1;\n        }\n    }\n}",
      "java": "public void shortest_distance(int[][] matrix) {\n    int n = matrix.length;\n    for (int i = 0; i < n; i++) {\n        for (int j = 0; j < n; j++) {\n            if (matrix[i][j] == -1) matrix[i][j] = (int)1e9;\n            if (i == j) matrix[i][j] = 0;\n        }\n    }\n    for (int k = 0; k < n; k++) {\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < n; j++) {\n                if (matrix[i][k] != (int)1e9 && matrix[k][j] != (int)1e9) {\n                    matrix[i][j] = Math.min(matrix[i][j], matrix[i][k] + matrix[k][j]);\n                }\n            }\n        }\n    }\n    for (int i = 0; i < n; i++) {\n        for (int j = 0; j < n; j++) {\n            if (matrix[i][j] == (int)1e9) matrix[i][j] = -1;\n        }\n    }\n}",
      "python": "def shortest_distance(matrix):\n    n = len(matrix)\n    for i in range(n):\n        for j in range(n):\n            if matrix[i][j] == -1: matrix[i][j] = float('inf')\n            if i == j: matrix[i][j] = 0\n            \n    for k in range(n):\n        for i in range(n):\n            for j in range(n):\n                if matrix[i][k] + matrix[k][j] < matrix[i][j]:\n                    matrix[i][j] = matrix[i][k] + matrix[k][j]\n                    \n    for i in range(n):\n        for j in range(n):\n            if matrix[i][j] == float('inf'): matrix[i][j] = -1",
      "javascript": "function shortestDistance(matrix) {\n    const n = matrix.length;\n    for (let i = 0; i < n; i++) {\n        for (let j = 0; j < n; j++) {\n            if (matrix[i][j] === -1) matrix[i][j] = Infinity;\n            if (i === j) matrix[i][j] = 0;\n        }\n    }\n    for (let k = 0; k < n; k++) {\n        for (let i = 0; i < n; i++) {\n            for (let j = 0; j < n; j++) {\n                if (matrix[i][k] + matrix[k][j] < matrix[i][j]) {\n                    matrix[i][j] = matrix[i][k] + matrix[k][j];\n                }\n            }\n        }\n    }\n    for (let i = 0; i < n; i++) {\n        for (let j = 0; j < n; j++) {\n            if (matrix[i][j] === Infinity) matrix[i][j] = -1;\n        }\n    }\n    return matrix;\n}"
    },
    "notes": "Outer loop MUST be k (the intermediate node). If k is placed in the inner loop, optimal multi-hop paths will not be discovered!"
  },
  {
    "id": "graph_12",
    "section": "graphs",
    "order": 12,
    "title": "Topological Sort (Kahn's BFS & DFS)",
    "difficulty": "Medium",
    "priority": "★★★",
    "patterns": [
      "DAG",
      "Indegree",
      "Kahn's Algorithm",
      "DFS with Stack"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Oracle",
      "Flipkart"
    ],
    "leetcodeUrl": "https://practice.geeksforgeeks.org/problems/topological-sort/1",
    "videoUrl": "https://www.youtube.com/watch?v=73sneFXuTEg",
    "visualizationType": "graph",
    "description": "Given a Directed Acyclic Graph (DAG) with `V` vertices and `E` edges, output any valid topological ordering of the vertices. In a topological sort, for every directed edge `u -> v`, vertex `u` must appear before `v` in the ordering.",
    "examples": [
      {
        "input": "V = 6, edges = [[5,0],[5,2],[2,3],[3,1],[4,0],[4,1]]",
        "output": "[5, 4, 2, 3, 1, 0] (one valid order)",
        "explanation": "All prerequisite dependencies are satisfied."
      },
      {
        "input": "V = 4, edges = [[1,0],[2,0],[3,0]]",
        "output": "[1, 2, 3, 0]",
        "explanation": "Node 0 has in-degree 3 and must be placed last."
      }
    ],
    "bruteForce": {
      "approach": "Check all V! permutations to verify if edge direction holds.",
      "timeComplexity": "O(V! * E)",
      "spaceComplexity": "O(V)"
    },
    "optimized": {
      "approach": "Kahn's Algorithm (BFS): compute in-degree of all nodes. Enqueue all nodes with in-degree 0. While queue is not empty, dequeue node `u`, append to result, and decrement in-degree of its neighbors. When neighbor reaches in-degree 0, enqueue it.",
      "timeComplexity": "O(V + E)",
      "spaceComplexity": "O(V)"
    },
    "solutions": {
      "cpp": "vector<int> topoSort(int V, vector<int> adj[]) {\n    vector<int> inDegree(V, 0);\n    for (int u = 0; u < V; u++) {\n        for (int v : adj[u]) inDegree[v]++;\n    }\n    queue<int> q;\n    for (int i = 0; i < V; i++) {\n        if (inDegree[i] == 0) q.push(i);\n    }\n    vector<int> topo;\n    while (!q.empty()) {\n        int u = q.front(); q.pop();\n        topo.push_back(u);\n        for (int v : adj[u]) {\n            if (--inDegree[v] == 0) q.push(v);\n        }\n    }\n    return topo;\n}",
      "java": "public int[] topoSort(int V, ArrayList<ArrayList<Integer>> adj) {\n    int[] inDegree = new int[V];\n    for (int u = 0; u < V; u++) {\n        for (int v : adj.get(u)) inDegree[v]++;\n    }\n    Queue<Integer> q = new LinkedList<>();\n    for (int i = 0; i < V; i++) {\n        if (inDegree[i] == 0) q.offer(i);\n    }\n    int[] topo = new int[V];\n    int idx = 0;\n    while (!q.isEmpty()) {\n        int u = q.poll();\n        topo[idx++] = u;\n        for (int v : adj.get(u)) {\n            if (--inDegree[v] == 0) q.offer(v);\n        }\n    }\n    return topo;\n}",
      "python": "from collections import deque\n\ndef topoSort(V, adj):\n    in_degree = [0] * V\n    for u in range(V):\n        for v in adj[u]:\n            in_degree[v] += 1\n    q = deque([i for i in range(V) if in_degree[i] == 0])\n    topo = []\n    while q:\n        u = q.popleft()\n        topo.append(u)\n        for v in adj[u]:\n            in_degree[v] -= 1\n            if in_degree[v] == 0:\n                q.append(v)\n    return topo",
      "javascript": "function topoSort(V, adj) {\n    const inDegree = new Array(V).fill(0);\n    for (let u = 0; u < V; u++) {\n        for (const v of adj[u]) inDegree[v]++;\n    }\n    const q = [];\n    for (let i = 0; i < V; i++) {\n        if (inDegree[i] === 0) q.push(i);\n    }\n    const topo = [];\n    let head = 0;\n    while (head < q.length) {\n        const u = q[head++];\n        topo.push(u);\n        for (const v of adj[u]) {\n            inDegree[v]--;\n            if (inDegree[v] === 0) q.push(v);\n        }\n    }\n    return topo;\n}"
    },
    "notes": "Topological sorting only applies to DAGs (Directed Acyclic Graphs). It is used for build systems (Makefile), package managers (npm), and course schedules."
  },
  {
    "id": "graph_13",
    "section": "graphs",
    "order": 13,
    "title": "Course Schedule (Can all courses be finished?)",
    "difficulty": "Medium",
    "priority": "★★★",
    "patterns": [
      "DAG",
      "Cycle Detection",
      "Topological Sort"
    ],
    "companies": [
      "Amazon",
      "Google",
      "Microsoft",
      "Meta",
      "Apple"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/course-schedule/",
    "videoUrl": "https://www.youtube.com/watch?v=EgI5nU9etnU",
    "visualizationType": "graph",
    "description": "There are a total of `numCourses` courses you have to take, labeled from `0` to `numCourses - 1`. You are given an array `prerequisites` where `prerequisites[i] = [a_i, b_i]` indicates that you must take course `b_i` first if you want to take course `a_i`. Return `true` if you can finish all courses. Otherwise, return `false`.",
    "examples": [
      {
        "input": "numCourses = 2, prerequisites = [[1,0]]",
        "output": "true",
        "explanation": "Take course 0 first, then course 1. Possible to finish all."
      },
      {
        "input": "numCourses = 2, prerequisites = [[1,0],[0,1]]",
        "output": "false",
        "explanation": "Deadlock cycle: course 1 requires course 0 and course 0 requires course 1."
      }
    ],
    "bruteForce": {
      "approach": "DFS path exploration checking for repeat visits.",
      "timeComplexity": "O(V^2)",
      "spaceComplexity": "O(V)"
    },
    "optimized": {
      "approach": "Model as a directed graph where an edge `b -> a` exists. Check if graph is a DAG using Kahn's algorithm. If count of processed courses equals `numCourses`, return true; otherwise cycle exists, return false.",
      "timeComplexity": "O(V + E)",
      "spaceComplexity": "O(V + E)"
    },
    "solutions": {
      "cpp": "bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {\n    vector<vector<int>> adj(numCourses);\n    vector<int> inDegree(numCourses, 0);\n    for (auto& p : prerequisites) {\n        adj[p[1]].push_back(p[0]);\n        inDegree[p[0]]++;\n    }\n    queue<int> q;\n    for (int i = 0; i < numCourses; i++) {\n        if (inDegree[i] == 0) q.push(i);\n    }\n    int count = 0;\n    while (!q.empty()) {\n        int u = q.front(); q.pop();\n        count++;\n        for (int v : adj[u]) {\n            if (--inDegree[v] == 0) q.push(v);\n        }\n    }\n    return count == numCourses;\n}",
      "java": "public boolean canFinish(int numCourses, int[][] prerequisites) {\n    List<List<Integer>> adj = new ArrayList<>();\n    for (int i = 0; i < numCourses; i++) adj.add(new ArrayList<>());\n    int[] inDegree = new int[numCourses];\n    for (int[] p : prerequisites) {\n        adj.get(p[1]).add(p[0]);\n        inDegree[p[0]]++;\n    }\n    Queue<Integer> q = new LinkedList<>();\n    for (int i = 0; i < numCourses; i++) {\n        if (inDegree[i] == 0) q.offer(i);\n    }\n    int count = 0;\n    while (!q.isEmpty()) {\n        int u = q.poll();\n        count++;\n        for (int v : adj.get(u)) {\n            if (--inDegree[v] == 0) q.offer(v);\n        }\n    }\n    return count == numCourses;\n}",
      "python": "from collections import deque\n\ndef canFinish(numCourses, prerequisites):\n    adj = [[] for _ in range(numCourses)]\n    in_degree = [0] * numCourses\n    for dest, src in prerequisites:\n        adj[src].append(dest)\n        in_degree[dest] += 1\n        \n    q = deque([i for i in range(numCourses) if in_degree[i] == 0])\n    count = 0\n    while q:\n        u = q.popleft()\n        count += 1\n        for v in adj[u]:\n            in_degree[v] -= 1\n            if in_degree[v] == 0:\n                q.append(v)\n    return count == numCourses",
      "javascript": "function canFinish(numCourses, prerequisites) {\n    const adj = Array.from({ length: numCourses }, () => []);\n    const inDegree = new Array(numCourses).fill(0);\n    for (const [dest, src] of prerequisites) {\n        adj[src].push(dest);\n        inDegree[dest]++;\n    }\n    const q = [];\n    for (let i = 0; i < numCourses; i++) {\n        if (inDegree[i] === 0) q.push(i);\n    }\n    let count = 0, head = 0;\n    while (head < q.length) {\n        const u = q[head++];\n        count++;\n        for (const v of adj[u]) {\n            inDegree[v]--;\n            if (inDegree[v] === 0) q.push(v);\n        }\n    }\n    return count === numCourses;\n}"
    },
    "notes": "Course Schedule II asks for the actual order of courses. Simply return the `topo` array if `count == numCourses`, else return `[]`."
  },
  {
    "id": "graph_14",
    "section": "graphs",
    "order": 14,
    "title": "Minimum Spanning Tree - Prim's Algorithm",
    "difficulty": "Medium",
    "priority": "★★★",
    "patterns": [
      "Greedy",
      "MST",
      "Min-Heap"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Cisco",
      "Adobe"
    ],
    "leetcodeUrl": "https://practice.geeksforgeeks.org/problems/minimum-spanning-tree/1",
    "videoUrl": "https://www.youtube.com/watch?v=mJcZjjKzyqk",
    "visualizationType": "graph",
    "description": "Given a weighted, undirected and connected graph of `V` vertices and `E` edges. Find the sum of weights of the edges of the Minimum Spanning Tree (MST) using Prim's algorithm.",
    "examples": [
      {
        "input": "V = 3, E = 3, edges = [[0,1,5],[1,2,10],[0,2,1]]",
        "output": "6",
        "explanation": "Edges in MST: (0, 2) weight 1, and (0, 1) weight 5. Total weight = 6."
      },
      {
        "input": "V = 2, E = 1, edges = [[0,1,5]]",
        "output": "5",
        "explanation": "Single edge MST weight is 5."
      }
    ],
    "bruteForce": {
      "approach": "Generate all possible spanning trees and find the one with minimal weight.",
      "timeComplexity": "Exponential",
      "spaceComplexity": "O(V)"
    },
    "optimized": {
      "approach": "Prim's Algorithm: Maintain a boolean array `inMST` and a Min-Heap of `{weight, node}`. Start from node 0. Pop min-weight edge. If node is already in MST, continue; else mark in MST and add weight to MST sum. Push all adjacent unvisited edges to min-heap.",
      "timeComplexity": "O(E log V)",
      "spaceComplexity": "O(V + E)"
    },
    "solutions": {
      "cpp": "int spanningTree(int V, vector<vector<int>> adj[]) {\n    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> pq;\n    vector<bool> inMST(V, false);\n    pq.push({0, 0}); // {weight, node}\n    int sum = 0;\n    while (!pq.empty()) {\n        auto top = pq.top(); pq.pop();\n        int w = top.first, u = top.second;\n        if (inMST[u]) continue;\n        inMST[u] = true;\n        sum += w;\n        for (auto& edge : adj[u]) {\n            int v = edge[0], weight = edge[1];\n            if (!inMST[v]) pq.push({weight, v});\n        }\n    }\n    return sum;\n}",
      "java": "public int spanningTree(int V, int E, List<List<int[]>> adj) {\n    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);\n    boolean[] inMST = new boolean[V];\n    pq.offer(new int[]{0, 0});\n    int sum = 0;\n    while (!pq.isEmpty()) {\n        int[] top = pq.poll();\n        int w = top[0], u = top[1];\n        if (inMST[u]) continue;\n        inMST[u] = true;\n        sum += w;\n        for (int[] edge : adj.get(u)) {\n            int v = edge[0], weight = edge[1];\n            if (!inMST[v]) pq.offer(new int[]{weight, v});\n        }\n    }\n    return sum;\n}",
      "python": "import heapq\n\ndef spanningTree(V, adj):\n    pq = [(0, 0)] # (weight, node)\n    in_mst = [False] * V\n    total_weight = 0\n    while pq:\n        w, u = heapq.heappop(pq)\n        if in_mst[u]: continue\n        in_mst[u] = True\n        total_weight += w\n        for v, weight in adj[u]:\n            if not in_mst[v]:\n                heapq.heappush(pq, (weight, v))\n    return total_weight",
      "javascript": "function spanningTree(V, adj) {\n    const inMST = new Array(V).fill(false);\n    const pq = [[0, 0]];\n    let totalWeight = 0;\n    while (pq.length > 0) {\n        pq.sort((a, b) => a[0] - b[0]);\n        const [w, u] = pq.shift();\n        if (inMST[u]) continue;\n        inMST[u] = true;\n        totalWeight += w;\n        for (const [v, weight] of adj[u]) {\n            if (!inMST[v]) pq.push([weight, v]);\n        }\n    }\n    return totalWeight;\n}"
    },
    "notes": "Prim's algorithm grows a single tree vertex-by-vertex. It is particularly efficient for dense graphs where E is close to V^2."
  },
  {
    "id": "graph_15",
    "section": "graphs",
    "order": 15,
    "title": "Minimum Spanning Tree - Kruskal's Algorithm",
    "difficulty": "Medium",
    "priority": "★★★",
    "patterns": [
      "Greedy",
      "Disjoint Set Union",
      "MST",
      "Sorting"
    ],
    "companies": [
      "Amazon",
      "Microsoft",
      "Google",
      "Samsung"
    ],
    "leetcodeUrl": "https://practice.geeksforgeeks.org/problems/minimum-spanning-tree/1",
    "videoUrl": "https://www.youtube.com/watch?v=DMnDM_sxVig",
    "visualizationType": "graph",
    "description": "Given a weighted undirected graph of `V` vertices and `E` edges, find the sum of weights of the edges in its Minimum Spanning Tree (MST) using Kruskal's algorithm and Disjoint Set Union (DSU).",
    "examples": [
      {
        "input": "V = 3, edges = [[0,1,5],[1,2,10],[0,2,1]]",
        "output": "6",
        "explanation": "Sorted edges: (0,2,1), (0,1,5), (1,2,10). Pick (0,2) and (0,1). Skip (1,2) as it forms a cycle. Sum = 6."
      },
      {
        "input": "V = 4, edges = [[0,1,1],[1,3,3],[3,2,4],[2,0,2],[0,3,2]]",
        "output": "5",
        "explanation": "MST picks edges (0,1,1), (0,2,2), (0,3,2). Total = 5."
      }
    ],
    "bruteForce": {
      "approach": "Sort edges, add to graph and run cycle detection DFS for each edge.",
      "timeComplexity": "O(E * (V + E))",
      "spaceComplexity": "O(V)"
    },
    "optimized": {
      "approach": "Kruskal's Algorithm: Sort all edges by weight ascending. Initialize DSU for V elements. Iterate over sorted edges: if find(u) != find(v), take edge, add weight to MST sum, and union(u, v). Stop when V - 1 edges are picked.",
      "timeComplexity": "O(E log E)",
      "spaceComplexity": "O(V + E)"
    },
    "solutions": {
      "cpp": "class DSU {\n    vector<int> parent, rank;\npublic:\n    DSU(int n) {\n        parent.resize(n);\n        iota(parent.begin(), parent.end(), 0);\n        rank.assign(n, 0);\n    }\n    int find(int i) {\n        if (parent[i] == i) return i;\n        return parent[i] = find(parent[i]);\n    }\n    bool unite(int i, int j) {\n        int root_i = find(i), root_j = find(j);\n        if (root_i != root_j) {\n            if (rank[root_i] < rank[root_j]) swap(root_i, root_j);\n            parent[root_j] = root_i;\n            if (rank[root_i] == rank[root_j]) rank[root_i]++;\n            return true;\n        }\n        return false;\n    }\n};\n\nint kruskalMST(int V, vector<vector<int>>& edges) {\n    // edges: [u, v, w]\n    sort(edges.begin(), edges.end(), [](auto& a, auto& b) { return a[2] < b[2]; });\n    DSU dsu(V);\n    int mstWeight = 0, count = 0;\n    for (auto& e : edges) {\n        if (dsu.unite(e[0], e[1])) {\n            mstWeight += e[2];\n            if (++count == V - 1) break;\n        }\n    }\n    return mstWeight;\n}",
      "java": "public class Kruskal {\n    static class DSU {\n        int[] parent, rank;\n        DSU(int n) {\n            parent = new int[n];\n            rank = new int[n];\n            for (int i = 0; i < n; i++) parent[i] = i;\n        }\n        int find(int i) {\n            if (parent[i] == i) return i;\n            return parent[i] = find(parent[i]);\n        }\n        boolean union(int i, int j) {\n            int root_i = find(i), root_j = find(j);\n            if (root_i != root_j) {\n                if (rank[root_i] < rank[root_j]) { int t = root_i; root_i = root_j; root_j = t; }\n                parent[root_j] = root_i;\n                if (rank[root_i] == rank[root_j]) rank[root_i]++;\n                return true;\n            }\n            return false;\n        }\n    }\n    public int kruskalMST(int V, int[][] edges) {\n        Arrays.sort(edges, (a, b) -> a[2] - b[2]);\n        DSU dsu = new DSU(V);\n        int mstWeight = 0, count = 0;\n        for (int[] e : edges) {\n            if (dsu.union(e[0], e[1])) {\n                mstWeight += e[2];\n                if (++count == V - 1) break;\n            }\n        }\n        return mstWeight;\n    }\n}",
      "python": "class DSU:\n    def __init__(self, n):\n        self.parent = list(range(n))\n        self.rank = [0] * n\n    def find(self, i):\n        if self.parent[i] == i: return i\n        self.parent[i] = self.find(self.parent[i])\n        return self.parent[i]\n    def union(self, i, j):\n        root_i, root_j = self.find(i), self.find(j)\n        if root_i != root_j:\n            if self.rank[root_i] < self.rank[root_j]:\n                root_i, root_j = root_j, root_i\n            self.parent[root_j] = root_i\n            if self.rank[root_i] == self.rank[root_j]:\n                self.rank[root_i] += 1\n            return True\n        return False\n\ndef kruskalMST(V, edges):\n    edges.sort(key=lambda x: x[2])\n    dsu = DSU(V)\n    mst_weight = 0\n    count = 0\n    for u, v, w in edges:\n        if dsu.union(u, v):\n            mst_weight += w\n            count += 1\n            if count == V - 1: break\n    return mst_weight",
      "javascript": "function kruskalMST(V, edges) {\n    edges.sort((a, b) => a[2] - b[2]);\n    const parent = Array.from({ length: V }, (_, i) => i);\n    const rank = new Array(V).fill(0);\n    function find(i) {\n        if (parent[i] === i) return i;\n        return parent[i] = find(parent[i]);\n    }\n    function union(i, j) {\n        let r1 = find(i), r2 = find(j);\n        if (r1 !== r2) {\n            if (rank[r1] < rank[r2]) [r1, r2] = [r2, r1];\n            parent[r2] = r1;\n            if (rank[r1] === rank[r2]) rank[r1]++;\n            return true;\n        }\n        return false;\n    }\n    let total = 0, count = 0;\n    for (const [u, v, w] of edges) {\n        if (union(u, v)) {\n            total += w;\n            if (++count === V - 1) break;\n        }\n    }\n    return total;\n}"
    },
    "notes": "Kruskal is an edge-based greedy algorithm. It is typically faster than Prim for sparse graphs where E << V^2."
  },
  {
    "id": "graph_16",
    "section": "graphs",
    "order": 16,
    "title": "Disjoint Set Union (DSU / Union-Find) with Path Compression & Rank",
    "difficulty": "Medium",
    "priority": "★★★",
    "patterns": [
      "DSU",
      "Path Compression",
      "Union by Rank"
    ],
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Meta",
      "Uber",
      "Apple"
    ],
    "leetcodeUrl": "https://leetcode.com/problems/redundant-connection/",
    "videoUrl": "https://www.youtube.com/watch?v=aBxjDBC4M1U",
    "visualizationType": "tree",
    "description": "Design and implement the Disjoint Set Union (DSU) data structure supporting `find(x)` with path compression and `union(x, y)` with union by rank/size. Explain why the amortized time complexity per operation is inverse Ackermann function O(alpha(N)) ≈ O(1).",
    "examples": [
      {
        "input": "DSU dsu(5); dsu.union(0, 1); dsu.union(1, 2); dsu.find(0) == dsu.find(2);",
        "output": "true",
        "explanation": "0, 1, 2 are in the same set."
      },
      {
        "input": "dsu.find(0) == dsu.find(3);",
        "output": "false",
        "explanation": "3 is not connected to component {0, 1, 2}."
      }
    ],
    "bruteForce": {
      "approach": "Naive tree representation without path compression or rank can degenerate into a linked list with O(N) find/union time.",
      "timeComplexity": "O(N) per op",
      "spaceComplexity": "O(N)"
    },
    "optimized": {
      "approach": "Combine Path Compression in `find()` (flattens tree structure so every node directly points to root) with Union by Rank/Size (attaches smaller tree under root of deeper tree).",
      "timeComplexity": "O(alpha(N)) ≈ O(1) amortized",
      "spaceComplexity": "O(N)"
    },
    "solutions": {
      "cpp": "class DSU {\n    vector<int> parent, rank;\npublic:\n    DSU(int n) {\n        parent.resize(n);\n        iota(parent.begin(), parent.end(), 0);\n        rank.assign(n, 0);\n    }\n    int find(int i) {\n        if (parent[i] == i) return i;\n        return parent[i] = find(parent[i]); // Path compression\n    }\n    bool unite(int i, int j) {\n        int root_i = find(i), root_j = find(j);\n        if (root_i == root_j) return false; // already in same set\n        if (rank[root_i] < rank[root_j]) swap(root_i, root_j);\n        parent[root_j] = root_i;\n        if (rank[root_i] == rank[root_j]) rank[root_i]++;\n        return true;\n    }\n};",
      "java": "class DSU {\n    private int[] parent;\n    private int[] rank;\n\n    public DSU(int n) {\n        parent = new int[n];\n        rank = new int[n];\n        for (int i = 0; i < n; i++) parent[i] = i;\n    }\n    public int find(int i) {\n        if (parent[i] == i) return i;\n        return parent[i] = find(parent[i]); // Path compression\n    }\n    public boolean union(int i, int j) {\n        int root_i = find(i), root_j = find(j);\n        if (root_i == root_j) return false;\n        if (rank[root_i] < rank[root_j]) {\n            int t = root_i; root_i = root_j; root_j = t;\n        }\n        parent[root_j] = root_i;\n        if (rank[root_i] == rank[root_j]) rank[root_i]++;\n        return true;\n    }\n}",
      "python": "class DSU:\n    def __init__(self, n):\n        self.parent = list(range(n))\n        self.rank = [0] * n\n        \n    def find(self, i):\n        if self.parent[i] == i: return i\n        self.parent[i] = self.find(self.parent[i]) # Path compression\n        return self.parent[i]\n        \n    def union(self, i, j):\n        root_i, root_j = self.find(i), self.find(j)\n        if root_i == root_j: return False\n        if self.rank[root_i] < self.rank[root_j]:\n            root_i, root_j = root_j, root_i\n        self.parent[root_j] = root_i\n        if self.rank[root_i] == self.rank[root_j]:\n            self.rank[root_i] += 1\n        return True",
      "javascript": "class DSU {\n    constructor(n) {\n        this.parent = Array.from({ length: n }, (_, i) => i);\n        this.rank = new Array(n).fill(0);\n    }\n    find(i) {\n        if (this.parent[i] === i) return i;\n        return this.parent[i] = this.find(this.parent[i]);\n    }\n    union(i, j) {\n        let r1 = this.find(i), r2 = this.find(j);\n        if (r1 === r2) return false;\n        if (this.rank[r1] < this.rank[r2]) [r1, r2] = [r2, r1];\n        this.parent[r2] = r1;\n        if (this.rank[r1] === this.rank[r2]) this.rank[r1]++;\n        return true;\n    }\n}"
    },
    "notes": "Inverse Ackermann function alpha(N) is less than 4 for any practical input N <= 10^80 (atoms in the universe). Thus operations run in virtually constant time O(1)!"
  }
];

// Expose to window and globalThis in browsers
if (typeof window !== 'undefined') {
  window.GRAPH_PROBLEMS = GRAPH_PROBLEMS;
}
if (typeof globalThis !== 'undefined') {
  globalThis.GRAPH_PROBLEMS = GRAPH_PROBLEMS;
}

// CommonJS export for Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { GRAPH_PROBLEMS };
}

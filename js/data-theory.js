/**
 * Placement Preparation - 15 Must-Know Placement Theory Questions + Best Order Roadmap
 * Curated from "DSA Placement Preparation - Very Important Question Bank for Coding Interviews"
 */

const THEORY_QUESTIONS = [
  {
    "id": "theory_1",
    "order": 1,
    "title": "Big-O vs Big-Omega vs Big-Theta - Explain with Graphs & Definitions",
    "category": "Complexity Analysis",
    "priority": "★★★",
    "summary": "Asymptotic notations used to describe algorithm performance boundaries as input size n approaches infinity.",
    "content": "\n### 1. Big-O Notation (\\(O\\)) - Asymptotic Upper Bound\n* **Formal Definition**: \\(f(n) = O(g(n))\\) if there exist positive constants \\(c\\) and \\(n_0\\) such that \\(0 \\le f(n) \\le c \\cdot g(n)\\) for all \\(n \\ge n_0\\).\n* **Meaning**: Represents the **worst-case guarantee** or upper limit. The algorithm will never take more time than \\(c \\cdot g(n)\\).\n* **Example**: Linear search takes \\(O(n)\\) in the worst case (element at the very end or absent).\n\n### 2. Big-Omega Notation (\\(\\Omega\\)) - Asymptotic Lower Bound\n* **Formal Definition**: \\(f(n) = \\Omega(g(n))\\) if there exist positive constants \\(c\\) and \\(n_0\\) such that \\(0 \\le c \\cdot g(n) \\le f(n)\\) for all \\(n \\ge n_0\\).\n* **Meaning**: Represents the **best-case guarantee** or floor. The algorithm will take at least \\(c \\cdot g(n)\\) operations.\n* **Example**: Linear search takes \\(\\Omega(1)\\) in the best case (element found at index 0).\n\n### 3. Big-Theta Notation (\\(\\Theta\\)) - Asymptotic Tight Bound\n* **Formal Definition**: \\(f(n) = \\Theta(g(n))\\) if and only if \\(f(n) = O(g(n))\\) AND \\(f(n) = \\Omega(g(n))\\). There exist positive constants \\(c_1, c_2, n_0\\) such that \\(c_1 \\cdot g(n) \\le f(n) \\le c_2 \\cdot g(n)\\) for all \\(n \\ge n_0\\).\n* **Meaning**: Represents the **precise order of growth**. The running time is sandwiched tightly between two multiples of \\(g(n)\\).\n* **Example**: Merge Sort always does \\(\\Theta(n \\log n)\\) operations in best, average, and worst cases.\n\n| Notation | Bound Type | Intuition | Math Condition (\\(n \\ge n_0\\)) |\n|---|---|---|---|\n| **\\(O(g(n))\\)** | Upper Bound | Worst-case ceiling | \\(f(n) \\le c \\cdot g(n)\\) |\n| **\\(\\Omega(g(n))\\)** | Lower Bound | Best-case floor | \\(f(n) \\ge c \\cdot g(n)\\) |\n| **\\(\\Theta(g(n))\\)** | Tight Bound | Exact growth rate | \\(c_1 \\cdot g(n) \\le f(n) \\le c_2 \\cdot g(n)\\) |\n"
  },
  {
    "id": "theory_2",
    "order": 2,
    "title": "Array vs Linked List - When Would You Choose Which and Why?",
    "category": "Data Structures",
    "priority": "★★★",
    "summary": "Comprehensive architectural and cache-locality comparison between contiguous memory arrays and node-based linked lists.",
    "content": "\n### Fundamental Differences\n\n| Criteria | Array / Dynamic Array (std::vector, ArrayList) | Singly / Doubly Linked List |\n|---|---|---|\n| **Memory Allocation** | Contiguous memory block | Non-contiguous, heap-allocated nodes |\n| **Random Access** | \\(O(1)\\) via index arithmetic (`base + i * size`) | \\(O(n)\\) sequential traversal required |\n| **Insertion / Deletion at Head** | \\(O(n)\\) (all elements shifted) | \\(O(1)\\) pointer update |\n| **Insertion / Deletion at Tail** | Amortized \\(O(1)\\) (if capacity available) | \\(O(1)\\) with tail pointer |\n| **Insertion / Deletion in Middle** | \\(O(n)\\) (shifting elements) | \\(O(1)\\) if node pointer known (else \\(O(n)\\) search) |\n| **Memory Overhead** | Minimal (slight unused capacity in dynamic arrays) | High (4-8 bytes pointer per node) |\n| **CPU Cache Locality** | **Exceptional** (spatial locality, cache line prefetching) | **Poor** (pointer chasing across heap fragments) |\n\n### When to choose an Array:\n1. Frequent random access / index lookups are required (binary search, matrix indexing, sorting).\n2. Read-heavy workloads where cache performance dominates throughput.\n3. Memory is constrained and pointer overhead cannot be tolerated.\n\n### When to choose a Linked List:\n1. Frequent insertions and deletions at the head/boundary (e.g., LRU Cache with Doubly Linked List + Hash Map).\n2. Size is completely unpredictable and memory allocation in large contiguous blocks fails due to fragmentation.\n3. Merging two pre-sorted lists in \\(O(1)\\) auxiliary space without copying elements.\n"
  },
  {
    "id": "theory_3",
    "order": 3,
    "title": "Stack vs Queue - Real-World Applications of Each",
    "category": "Data Structures",
    "priority": "★★★",
    "summary": "LIFO vs FIFO mechanics and their pervasive deployment in software architecture and systems engineering.",
    "content": "\n### Stack (LIFO: Last-In, First-Out)\nElements are pushed and popped from the same end (top).\n\n#### Real-World Applications:\n1. **Call Stack & Function Execution**: Language runtime engines track active stack frames, local variables, and return addresses.\n2. **Undo / Redo Buffers**: Text editors store keystroke deltas in undo and redo stacks.\n3. **Expression Evaluation & Syntax Parsing**: Compilers parse mathematical expressions using Dijkstra's Shunting-Yard algorithm (infix to postfix) and validate balanced parentheses.\n4. **Browser History Navigation**: The \"Back\" button pops the current URL and displays the prior page from a navigation stack.\n5. **Backtracking Algorithms**: DFS traversal, maze solving, and N-Queens utilize explicit stacks or recursion stacks.\n\n---\n\n### Queue (FIFO: First-In, First-Out)\nElements are enqueued at the rear and dequeued from the front.\n\n#### Real-World Applications:\n1. **CPU & OS Process Scheduling**: Ready queue in operating systems (Round Robin, FCFS scheduling).\n2. **Asynchronous Message Brokers**: RabbitMQ, Apache Kafka, AWS SQS buffer requests between decoupled microservices.\n3. **Print Spooling**: Network printer queues jobs sequentially as they arrive.\n4. **Graph BFS Traversal**: Web crawlers traverse links level-by-level using a FIFO URL queue.\n5. **Rate Limiting & Network Buffers**: Network routers buffer packets arriving in bursts using leaky-bucket FIFO buffers.\n"
  },
  {
    "id": "theory_4",
    "order": 4,
    "title": "What is a Hash Collision? Explain Chaining vs Open Addressing",
    "category": "Hashing",
    "priority": "★★★",
    "summary": "Resolution strategies when two distinct keys hash to the same bucket index.",
    "content": "\n### What is a Hash Collision?\nA hash collision occurs when two distinct keys \\(k_1 \\neq k_2\\) produce the exact same hash index: \\(h(k_1) = h(k_2)\\). By the **Pigeonhole Principle**, because keyspace is typically larger than bucket array size, collisions are mathematically inevitable.\n\n---\n\n### Collision Resolution Technique 1: Separate Chaining\n* Each bucket in the hash table points to a linked list (or balanced BST when chain length exceeds threshold, like Java 8's Red-Black Tree at \\(\\text{TREEIFY\\_THRESHOLD} = 8\\)).\n* **Insertion**: Compute index \\(h(k)\\), prepend/append key-value pair to bucket's chain (\\(O(1)\\)).\n* **Search/Delete**: Traverse chain in bucket \\(h(k)\\).\n* **Average Time**: \\(O(1 + \\alpha)\\) where \\(\\alpha = n / m\\) is the load factor.\n\n### Collision Resolution Technique 2: Open Addressing (Closed Hashing)\nAll elements are stored directly inside the bucket array itself (no external linked lists). When collision occurs, probe for the next empty slot.\n1. **Linear Probing**: \\(h(k, i) = (h(k) + i) \\pmod m\\).\n   * Problem: **Primary Clustering** (long contiguous occupied blocks grow, degrading search to \\(O(n)\\)).\n2. **Quadratic Probing**: \\(h(k, i) = (h(k) + c_1 i + c_2 i^2) \\pmod m\\).\n   * Eliminates primary clustering; susceptible to **Secondary Clustering**.\n3. **Double Hashing**: \\(h(k, i) = (h_1(k) + i \\cdot h_2(k)) \\pmod m\\).\n   * Excellent distribution; closest to uniform hashing.\n\n| Comparison Metric | Separate Chaining | Open Addressing |\n|---|---|---|\n| **Max Load Factor (\\(\\alpha\\))** | Can exceed 1.0 (\\(\\alpha > 1\\)) | Must be \\(< 1.0\\) (typically resized at \\(0.7\\)) |\n| **Cache Performance** | Poorer (pointer chasing) | Excellent (contiguous array probing) |\n| **Deletion Complexity** | Simple list node removal | Requires `DELETED` (tombstone) markers |\n| **Memory Overhead** | Pointer overhead per node | Must allocate larger array to maintain \\(\\alpha < 0.7\\) |\n"
  },
  {
    "id": "theory_5",
    "order": 5,
    "title": "Why is Quick Sort Preferred for Arrays, and Merge Sort for Linked Lists?",
    "category": "Searching & Sorting",
    "priority": "★★★",
    "summary": "Cache locality and pointer mechanics dictate sorting algorithm suitability across memory models.",
    "content": "\n### Why Quick Sort is Preferred for Arrays:\n1. **In-Place Execution**: Quick Sort operates in \\(O(1)\\) auxiliary space (excluding \\(O(\\log n)\\) recursion stack), whereas Merge Sort requires \\(O(n)\\) temporary array space to merge.\n2. **Hardware Cache Locality**: Arrays exhibit exceptional spatial locality. Quick Sort's partition accesses elements sequentially from left and right pointers, enabling CPU hardware cache lines and branch prediction to run at peak throughput.\n3. **Low Constant Factor**: The inner loop of Quick Sort is tiny (a few comparisons and swaps), making it significantly faster than Merge Sort on modern hardware despite both averaging \\(O(n \\log n)\\).\n\n---\n\n### Why Merge Sort is Preferred for Linked Lists:\n1. **\\(O(1)\\) Auxiliary Space Merging**: Merging two sorted linked lists requires only rewiring next pointers! Unlike arrays, no temporary buffer of size \\(O(n)\\) is needed.\n2. **No Random Access Needed**: Quick Sort depends heavily on fast \\(O(1)\\) index-based element swapping and random pivot selection. Traversing to index \\(k\\) in a linked list takes \\(O(k)\\), rendering Quick Sort inefficient.\n3. **Guaranteed \\(O(n \\log n)\\) Time**: Merge Sort has no worst-case \\(O(n^2)\\) risk like Quick Sort, and it is strictly **stable**.\n"
  },
  {
    "id": "theory_6",
    "order": 6,
    "title": "Binary Tree vs BST vs AVL Tree vs Red-Black Tree",
    "category": "Trees",
    "priority": "★★★",
    "summary": "Evolution of hierarchical tree structures from basic pointers to self-balancing height invariants.",
    "content": "\n### 1. Binary Tree\n* Generic tree where each node has at most two children (`left` and `right`).\n* No ordering rules. Searching takes \\(O(n)\\).\n\n### 2. Binary Search Tree (BST)\n* **Ordering Property**: For every node \\(X\\), \\(\\text{all keys in left subtree} < X < \\text{all keys in right subtree}\\).\n* Search/Insert/Delete: Average \\(O(\\log n)\\), but worst-case **\\(O(n)\\)** when degenerate (inserted in sorted order, forming a skewed linked list).\n\n### 3. AVL Tree (Adelson-Velsky and Landis)\n* **Strict Balance Factor**: For every node, \\(|\\text{height}(left) - \\text{height}(right)| \\le 1\\).\n* Height is strictly bounded by \\(1.44 \\log_2 n\\).\n* Rebalances via **Rotations** (LL, RR, LR, RL).\n* **Best for**: Lookup-intensive applications (faster search because height is strictly minimal).\n\n### 4. Red-Black Tree\n* Self-balancing BST using color bits (Red / Black) with 5 rules:\n  1. Every node is either Red or Black.\n  2. Root is always Black.\n  3. No two adjacent Red nodes (no Red child of Red parent).\n  4. Every path from a node to descendant NULL leaves contains equal number of Black nodes.\n  5. New leaves (NIL) are Black.\n* Height is bounded by \\(2 \\log_2(n + 1)\\).\n* **Best for**: Insert/delete intensive workloads because it requires fewer rotations (at most 2 rotations on insertion, 3 on deletion).\n* **Standard Implementations**: C++ `std::map` / `std::set`, Java `TreeMap` / `TreeSet`, Linux CFS scheduler.\n\n| Feature | BST | AVL Tree | Red-Black Tree |\n|---|---|---|---|\n| **Worst-case Search** | \\(O(n)\\) | \\(O(\\log n)\\) | \\(O(\\log n)\\) |\n| **Worst-case Insert** | \\(O(n)\\) | \\(O(\\log n)\\) | \\(O(\\log n)\\) |\n| **Balance Strictness** | None | Extremely strict (\\(\\le 1\\) height diff) | Relaxed (max height \\(\\le 2 \\times \\min\\)) |\n| **Rotations on Insert** | 0 | Up to \\(O(\\log n)\\) | **At most 2** |\n"
  },
  {
    "id": "theory_7",
    "order": 7,
    "title": "Min Heap vs Max Heap - Why is Building a Heap O(n) and Not O(n log n)?",
    "category": "Heap",
    "priority": "★★★",
    "summary": "Complete mathematical derivation proving why bottom-up heap construction runs in linear time.",
    "content": "\n### Min Heap vs Max Heap Properties\n* **Min Heap**: The value of each node is \\(\\ge\\) the value of its parent. Root is minimum.\n* **Max Heap**: The value of each node is \\(\\le\\) the value of its parent. Root is maximum.\n\n---\n\n### The Mathematical Proof: Why Build Heap is \\(O(n)\\)\n\nA common misconception is that building a heap of \\(n\\) elements takes \\(O(n \\log n)\\) because inserting into a heap takes \\(O(\\log n)\\). While inserting one-by-one is \\(O(n \\log n)\\), bottom-up `heapify` runs in **\\(O(n)\\)**.\n\n#### Derivation:\nIn a complete binary tree of height \\(h = \\lfloor \\log_2 n \\rfloor\\):\n* At height 0 (leaves): there are \\(\\approx n / 2\\) nodes requiring **0** swaps.\n* At height 1: there are \\(\\approx n / 4\\) nodes requiring at most **1** swap.\n* At height 2: there are \\(\\approx n / 8\\) nodes requiring at most **2** swaps.\n* At height \\(k\\): there are \\(\\approx n / 2^{k+1}\\) nodes requiring at most \\(k\\) swaps.\n\nTotal operations \\(S\\):\n\\[\nS = \\sum_{k=0}^{\\infty} \\frac{n}{2^{k+1}} \\cdot k = \\frac{n}{2} \\sum_{k=0}^{\\infty} \\frac{k}{2^k}\n\\]\nUsing the geometric series formula for \\(\\sum_{k=0}^{\\infty} k x^k = \\frac{x}{(1 - x)^2}\\) with \\(x = 1/2\\):\n\\[\n\\sum_{k=0}^{\\infty} \\frac{k}{2^k} = \\frac{1/2}{(1 - 1/2)^2} = \\frac{1/2}{1/4} = 2\n\\]\nMultiplying back by \\(n / 2\\):\n\\[\nS = \\frac{n}{2} \\times 2 = n = \\mathbf{O(n)}\n\\]\nBecause most nodes are located near the bottom where height is minimal, the sum converges to \\(O(n)\\)!\n"
  },
  {
    "id": "theory_8",
    "order": 8,
    "title": "BFS vs DFS - When to Use Which? Which Uses More Memory?",
    "category": "Graphs",
    "priority": "★★★",
    "summary": "Queue vs Stack traversal dynamics, memory bounds, and algorithmic selection criteria.",
    "content": "\n### Fundamental Comparison\n\n| Dimension | Breadth First Search (BFS) | Depth First Search (DFS) |\n|---|---|---|\n| **Data Structure** | FIFO Queue | LIFO Stack (or Call Stack) |\n| **Exploration Strategy** | Level by level (concentric ripples) | Deep into branches until leaf/backtrack |\n| **Shortest Path** | **Guaranteed shortest path** in unweighted graphs | Does **NOT** find shortest path |\n| **Memory Consumption** | \\(O(W)\\) where \\(W\\) is maximum tree width | \\(O(H)\\) where \\(H\\) is maximum tree depth |\n\n---\n\n### Which Uses More Memory?\n* **Balanced Wide Tree (Branching Factor \\(b\\), Depth \\(d\\))**:\n  * BFS Queue holds the entire bottom level: \\(O(b^d)\\) memory.\n  * DFS Stack holds only one path from root to leaf: \\(O(d)\\) memory.\n  * **Result**: **BFS uses vastly more memory** on wide/bushy graphs.\n* **Deep Skewed Graph (Line Graph)**:\n  * Both BFS and DFS require \\(O(n)\\) memory.\n\n---\n\n### When to Use BFS:\n1. Finding the **shortest path or minimum steps** in unweighted graphs/grids (e.g., Word Ladder, Knight's Tour).\n2. Level-order traversal or finding nodes within distance \\(K\\).\n3. Finding connected components in spatial grids.\n\n### When to Use DFS:\n1. Cycle detection (undirected and directed graphs).\n2. **Topological Sorting** and Strongly Connected Components (Tarjan / Kosaraju).\n3. Backtracking and puzzle solving (Sudoku, N-Queens, Rat in Maze).\n4. Memory is severely constrained and tree is wide.\n"
  },
  {
    "id": "theory_9",
    "order": 9,
    "title": "Dijkstra vs Bellman-Ford vs Floyd-Warshall - Complete Comparison Table",
    "category": "Graphs",
    "priority": "★★★",
    "summary": "Definitive comparative matrix of shortest-path graph algorithms.",
    "content": "\n### Shortest Path Algorithms Comparison Matrix\n\n| Property | Dijkstra's Algorithm | Bellman-Ford Algorithm | Floyd-Warshall Algorithm |\n|---|---|---|---|\n| **Scope** | Single-Source Shortest Path (SSSP) | Single-Source Shortest Path (SSSP) | All-Pairs Shortest Path (APSP) |\n| **Algorithm Paradigm** | Greedy + Priority Queue | Dynamic Programming (Edge Relaxation) | Dynamic Programming (Matrix) |\n| **Time Complexity** | \\(O((V + E) \\log V)\\) | \\(O(V \\cdot E)\\) | \\(O(V^3)\\) |\n| **Space Complexity** | \\(O(V + E)\\) | \\(O(V)\\) | \\(O(V^2)\\) |\n| **Negative Edge Weights?** | **NO** (fails or incorrect result) | **YES** (handles properly) | **YES** (handles properly) |\n| **Negative Cycle Detection?** | Cannot detect | **YES** (detects if relaxation succeeds in \\(V\\)-th pass) | **YES** (detects if \\(\\text{dist}[i][i] < 0\\)) |\n| **Optimal Graph Type** | Sparse or Dense with non-negative weights | Graphs with potential negative edge costs | Small graphs (\\(V \\le 500\\)) requiring all-pairs distances |\n\n### Interview Tip:\n* If edges have uniform unit weights (all 1) \\(\\rightarrow\\) Use **0-1 BFS** or standard **BFS** in \\(O(V + E)\\).\n* If graph is a DAG \\(\\rightarrow\\) Use **Topological Sort + Relaxation** in \\(O(V + E)\\).\n"
  },
  {
    "id": "theory_10",
    "order": 10,
    "title": "Prim's vs Kruskal's Algorithm - When is Prim Better, When is Kruskal Better?",
    "category": "Graphs",
    "priority": "★★★",
    "summary": "Vertex-growing vs edge-merging Minimum Spanning Tree algorithms and performance trade-offs.",
    "content": "\n### Core Architectural Differences\n\n| Dimension | Prim's Algorithm | Kruskal's Algorithm |\n|---|---|---|\n| **Approach** | Vertex-centric (grows a single tree cut by cut) | Edge-centric (forest of trees merged together) |\n| **Core Data Structure** | Min-Heap / Priority Queue + Visited array | Disjoint Set Union (DSU) + Sorted edge list |\n| **Time Complexity** | \\(O(E \\log V)\\) with binary heap | \\(O(E \\log E) = O(E \\log V)\\) (sorting edges) |\n| **Graph Type Preference** | **Dense Graphs** (\\(E \\approx V^2\\)) | **Sparse Graphs** (\\(E \\ll V^2\\)) |\n| **Disconnected Graph Behavior** | Finds MST of only the connected component containing start node | Can naturally build a **Minimum Spanning Forest** |\n\n### When to choose Prim's Algorithm:\n1. When the graph is **dense** (many edges): Prim's using an adjacency matrix or Fibonacci heap runs in \\(O(V^2)\\), outperforming Kruskal's \\(O(E \\log E)\\) sorting step.\n2. When edges are streamed or generated dynamically on the fly from adjacent nodes.\n\n### When to choose Kruskal's Algorithm:\n1. When the graph is **sparse**: sorting a small number of edges \\(E\\) is very fast.\n2. When the edges are already given in sorted order (reduces Kruskal's to nearly \\(O(E \\cdot \\alpha(V)) \\approx O(E)\\)).\n3. Easier to code and reason about using standard Disjoint Set Union.\n"
  },
  {
    "id": "theory_11",
    "order": 11,
    "title": "Greedy vs Dynamic Programming - Key Differences & Invariants",
    "category": "Dynamic Programming",
    "priority": "★★★",
    "summary": "Greedy choice property vs overlapping subproblems and optimal substructure.",
    "content": "\n### The Two Golden Properties of DP & Greedy:\nBoth paradigms require **Optimal Substructure** (an optimal solution to the problem contains optimal solutions to subproblems).\n\nThe critical divergence lies in how decisions are made:\n\n| Feature | Greedy Algorithms | Dynamic Programming |\n|---|---|---|\n| **Decision Rule** | Makes the locally optimal choice at each step without reconsidering | Evaluates all possible choices, storing subproblem results to find global optimum |\n| **Backtracking / Reversals** | **Never reconsiders** past choices | Considers choices simultaneously (top-down or bottom-up) |\n| **Subproblem Overlap** | Subproblems do not need to overlap | **Requires Overlapping Subproblems** to provide efficiency over naive recursion |\n| **Correctness Guarantee** | Requires formal proof (Greedy Choice Property + Exchange Argument) | Guaranteed optimal if recurrence relation and base cases are correct |\n| **Canonical Example** | Fractional Knapsack, Dijkstra, Huffman Coding | 0/1 Knapsack, Edit Distance, LCS, LIS |\n\n### Why Greedy Fails on 0/1 Knapsack:\nConsider knapsack capacity \\(W = 5\\) with items:\n* Item A: \\(v = 60, w = 1\\) (ratio 60)\n* Item B: \\(v = 100, w = 3\\) (ratio 33.3)\n* Item C: \\(v = 120, w = 4\\) (ratio 30)\n\nGreedy by ratio picks Item A (weight 1) + Item B (weight 3), total value = 160.\nOptimal DP solution picks Item A (weight 1) + Item C (weight 4), total value = 180!\n"
  },
  {
    "id": "theory_12",
    "order": 12,
    "title": "Memoization (Top-down) vs Tabulation (Bottom-up) - Pros & Cons",
    "category": "Dynamic Programming",
    "priority": "★★★",
    "summary": "Recursive on-demand caching vs iterative table construction.",
    "content": "\n### Memoization (Top-Down DP)\nStarts from the original target problem and breaks it down recursively into smaller subproblems. Caches results in a lookup table (hash map or array).\n\n* **Pros**:\n  1. **Intuitive**: Direct translation of mathematical recurrence relation.\n  2. **Sparse State Space**: Only computes subproblems that are actually required to answer the root query.\n* **Cons**:\n  1. **Call Stack Overhead**: Incurs function call overhead for every recursive invocation.\n  2. **Risk of Stack Overflow**: Deep recursion on large \\(n\\) (e.g., \\(n > 10^5\\)) can exceed OS thread stack limits.\n\n---\n\n### Tabulation (Bottom-Up DP)\nStarts from the smallest base cases and iteratively fills a table up to the final target problem.\n\n* **Pros**:\n  1. **Zero Stack Overhead**: Plain iterative loops, immune to stack overflow.\n  2. **Space Optimization**: Often allows reducing space from \\(O(N^2)\\) to \\(O(N)\\) or \\(O(N)\\) to \\(O(1)\\) (e.g., Fibonacci, House Robber, 0/1 Knapsack).\n  3. **High CPU Cache Locality**: Iterating sequentially through arrays leverages hardware prefetching.\n* **Cons**:\n  1. Computes all states in the table, even if some states are never needed for the final solution.\n  2. Defining iteration order (especially in Interval DP or Tree DP) requires careful planning.\n"
  },
  {
    "id": "theory_13",
    "order": 13,
    "title": "What is a Trie? When Would You Choose a Trie Over a Hash Map?",
    "category": "Advanced Data Structures",
    "priority": "★★★",
    "summary": "Prefix tree characteristics and comparative advantages over hash tables for string operations.",
    "content": "\n### What is a Trie (Prefix Tree)?\nA Trie is an ordered tree data structure used to store an associative array where keys are strings. All descendants of a node share a common string prefix associated with that node. Root represents the empty string.\n\n---\n\n### When Would You Choose a Trie Over a Hash Map?\n\n| Feature | Hash Map (`unordered_map`) | Trie |\n|---|---|---|\n| **Prefix Search (`startsWith`)** | \\(O(N \\cdot L)\\) (requires scanning all stored keys) | **\\(O(L)\\)** (instant prefix traversal) |\n| **Autocomplete / Typeahead** | Inefficient | **Ideal** (traverse to prefix node, collect subtree words) |\n| **Lexicographical Ordering** | Requires sorting all keys \\(O(N \\log N)\\) | **Naturally sorted** via in-order / alphabetical traversal |\n| **Worst-case Lookup** | \\(O(L)\\) average, but \\(O(N \\cdot L)\\) on hash collisions | **Guaranteed \\(O(L)\\)** regardless of collision |\n| **Wildcard / Fuzzy Matching** | Impossible without regex scanning | Supported efficiently via DFS backtracking on branch nodes |\n| **Memory Footprint** | Low to moderate | Can be high due to unused pointer arrays (26 pointers per node) |\n\n### Best Use Cases for Trie:\n* Search engine autocomplete / suggest boxes.\n* Spell checkers and dictionary lookups.\n* IP routing tables (Longest Prefix Match).\n* T9 predictive text algorithms.\n"
  },
  {
    "id": "theory_14",
    "order": 14,
    "title": "What is Disjoint Set Union (DSU)? Explain Path Compression & Union by Rank",
    "category": "Advanced Data Structures",
    "priority": "★★★",
    "summary": "Partitioning elements into disjoint sets with near-constant inverse Ackermann complexity.",
    "content": "\n### What is Disjoint Set Union (DSU)?\nDSU (Union-Find) maintains a collection of disjoint dynamic sets. It provides two operations:\n1. `find(i)`: Return the representative/root of the set containing element \\(i\\).\n2. `union(i, j)`: Merge the set containing \\(i\\) with the set containing \\(j\\).\n\n---\n\n### Optimization 1: Path Compression\nWhen finding the root of \\(i\\), rewrite the parent pointers of all visited ancestors along the path directly to the root node!\n```cpp\nint find(int i) {\n    if (parent[i] == i) return i;\n    return parent[i] = find(parent[i]); // Flattens the tree!\n}\n```\n* Effect: Subsequent `find` operations on any node in that tree run in \\(O(1)\\).\n\n---\n\n### Optimization 2: Union by Rank / Size\nAlways attach the root of the tree with smaller depth (rank) under the root of the tree with greater depth.\n```cpp\nvoid unite(int i, int j) {\n    int root_i = find(i), root_j = find(j);\n    if (root_i != root_j) {\n        if (rank[root_i] < rank[root_j]) swap(root_i, root_j);\n        parent[root_j] = root_i;\n        if (rank[root_i] == rank[root_j]) rank[root_i]++;\n    }\n}\n```\n* Effect: Keeps tree height strictly logarithmic: \\(O(\\log n)\\).\n\n---\n\n### Combined Amortized Complexity: \\(O(\\alpha(n))\\)\nWhen both Path Compression and Union by Rank are combined, the amortized time per operation is \\(O(\\alpha(n))\\), where \\(\\alpha\\) is the **Inverse Ackermann Function**.\nFor all realistic values \\(n \\le 10^{80}\\) (the estimated number of atoms in the observable universe), \\(\\alpha(n) < 5\\). Hence, operations run in **virtually constant \\(O(1)\\) time**!\n"
  },
  {
    "id": "theory_15",
    "order": 15,
    "title": "Stable vs Unstable Sorting Algorithms - Definition & Real-World Impact",
    "category": "Searching & Sorting",
    "priority": "★★★",
    "summary": "Relative ordering guarantees for duplicate keys and practical multi-column sorting scenarios.",
    "content": "\n### Definition\n* **Stable Sorting Algorithm**: Preserves the original relative order of elements that have equal keys/values. If element \\(A\\) appears before \\(B\\) in the input and \\(\\text{key}(A) == \\text{key}(B)\\), \\(A\\) is guaranteed to appear before \\(B\\) in the sorted output.\n* **Unstable Sorting Algorithm**: Does **not** guarantee the relative ordering of equal keys.\n\n---\n\n### Classification of Common Sorting Algorithms\n\n| Stable Algorithms | Unstable Algorithms |\n|---|---|\n| **Merge Sort** | **Quick Sort** (in-place partitioning swaps over distance) |\n| **Insertion Sort** | **Heap Sort** (heap extraction disrupts relative order) |\n| **Bubble Sort** | **Selection Sort** (long-distance swap jumps past duplicates) |\n| **Counting Sort** | **Radix Sort using unstable inner pass** |\n| **TimSort** (Python & Java `Arrays.sort(Object[])`) | |\n\n---\n\n### Real-World Importance of Stability: Multi-Column Sorting\nImagine sorting an e-commerce catalog of products:\n1. First, user sorts by **Product Name** alphabetically.\n2. Next, user sorts by **Price** ascending.\n\nIf the second sort is **Stable**, products with identical prices will remain sorted alphabetically by product name!\nIf the second sort is **Unstable**, the alphabetical ordering among equal-priced products is destroyed and scrambled.\n"
  }
];
const BEST_ORDER_ROADMAP = {
  "steps": [
    {
      "step": 1,
      "title": "Arrays & Strings + Two Pointers + Sliding Window",
      "priority": "★★★ Must Do",
      "description": "Master array manipulation, Kadane's algorithm, two-pointer techniques, and sliding window string patterns.",
      "problems": [
        "arr_1",
        "arr_2",
        "arr_3",
        "arr_4",
        "arr_6",
        "arr_15",
        "arr_18",
        "arr_20"
      ]
    },
    {
      "step": 2,
      "title": "Hashing (Frequency counting & Prefix Sum)",
      "priority": "★★★ Must Do",
      "description": "Fast lookups, prefix sum hash map combinations, and subarray sum problems.",
      "problems": [
        "hash_1",
        "hash_2",
        "hash_3",
        "hash_4",
        "hash_8"
      ]
    },
    {
      "step": 3,
      "title": "Searching & Sorting (Binary search variants)",
      "priority": "★★★ Must Do",
      "description": "Binary search on answers, rotated arrays, and fundamental sorting partitioning.",
      "problems": [
        "ss_1",
        "ss_2",
        "ss_3",
        "ss_4",
        "ss_7",
        "ss_8",
        "ss_10"
      ]
    },
    {
      "step": 4,
      "title": "Linked Lists (Pointer manipulation)",
      "priority": "★★★ Must Do",
      "description": "In-place pointer reversal, fast & slow pointer cycle detection, and list merging.",
      "problems": [
        "ll_1",
        "ll_2",
        "ll_3",
        "ll_4",
        "ll_7",
        "ll_10",
        "ll_11"
      ]
    },
    {
      "step": 5,
      "title": "Stacks & Queues (Monotonic Stack patterns)",
      "priority": "★★★ Must Do",
      "description": "Balanced parentheses, Next Greater Element, Histogram max area, and Sliding Window Max.",
      "problems": [
        "sq_3",
        "sq_4",
        "sq_5",
        "sq_6",
        "sq_7",
        "sq_12"
      ]
    },
    {
      "step": 6,
      "title": "Trees & Binary Search Trees (Traversals & Properties)",
      "priority": "★★★ Must Do",
      "description": "DFS/BFS traversals, height/diameter, LCA, BST validation, and Path Sum.",
      "problems": [
        "tree_1",
        "tree_2",
        "tree_3",
        "tree_4",
        "tree_6",
        "tree_9",
        "tree_10",
        "tree_14",
        "tree_15"
      ]
    },
    {
      "step": 7,
      "title": "Heap & Priority Queue (Kth problems & Streams)",
      "priority": "★★ Important",
      "description": "Kth largest element, running stream medians, and top-K frequent elements.",
      "problems": [
        "heap_1",
        "heap_2",
        "heap_3",
        "heap_4",
        "heap_5",
        "heap_6",
        "heap_7"
      ]
    },
    {
      "step": 8,
      "title": "Recursion & Backtracking + Greedy",
      "priority": "★★ Important",
      "description": "Subsets, permutations, N-Queens, Sudoku, Interval merging, and scheduling.",
      "problems": [
        "rec_1",
        "rec_2",
        "rec_3",
        "rec_4",
        "rec_5",
        "gr_1",
        "gr_4",
        "gr_5",
        "gr_7"
      ]
    },
    {
      "step": 9,
      "title": "Graphs + Dynamic Programming (Advanced Tier)",
      "priority": "★★★ Must Do",
      "description": "BFS/DFS, Dijkstra, Topo Sort, DSU, 0/1 Knapsack, Coin Change, LCS, LIS, and Edit Distance.",
      "problems": [
        "graph_2",
        "graph_3",
        "graph_4",
        "graph_7",
        "graph_9",
        "graph_12",
        "graph_16",
        "dp_2",
        "dp_3",
        "dp_4",
        "dp_6",
        "dp_9",
        "dp_10",
        "dp_11"
      ]
    }
  ],
  "firstPriorityChecklist": [
    {
      "title": "Two Sum",
      "id": "arr_7",
      "section": "arrays-strings"
    },
    {
      "title": "Kadane's Algorithm (Max Subarray Sum)",
      "id": "arr_8",
      "section": "arrays-strings"
    },
    {
      "title": "Reverse a Linked List",
      "id": "ll_1",
      "section": "linked-lists"
    },
    {
      "title": "Detect Cycle in a Linked List",
      "id": "ll_3",
      "section": "linked-lists"
    },
    {
      "title": "Valid Parentheses",
      "id": "sq_5",
      "section": "stack-queue"
    },
    {
      "title": "Next Greater Element",
      "id": "sq_6",
      "section": "stack-queue"
    },
    {
      "title": "Longest Substring Without Repeating Characters",
      "id": "arr_18",
      "section": "arrays-strings"
    },
    {
      "title": "Subarray Sum Equals K",
      "id": "hash_5",
      "section": "hashing"
    },
    {
      "title": "Binary Search",
      "id": "ss_1",
      "section": "searching-sorting"
    },
    {
      "title": "Search in Rotated Sorted Array",
      "id": "ss_3",
      "section": "searching-sorting"
    },
    {
      "title": "Lowest Common Ancestor in Binary Tree",
      "id": "tree_9",
      "section": "trees-bst"
    },
    {
      "title": "Level Order Traversal (BFS)",
      "id": "tree_2",
      "section": "trees-bst"
    },
    {
      "title": "Validate Binary Search Tree",
      "id": "tree_13",
      "section": "trees-bst"
    },
    {
      "title": "Kth Largest Element in an Array",
      "id": "heap_3",
      "section": "heap-priority-queue"
    },
    {
      "title": "Number of Islands",
      "id": "graph_7",
      "section": "graphs"
    },
    {
      "title": "BFS & DFS of Graph",
      "id": "graph_2",
      "section": "graphs"
    },
    {
      "title": "Dijkstra's Algorithm",
      "id": "graph_9",
      "section": "graphs"
    },
    {
      "title": "Topological Sort",
      "id": "graph_12",
      "section": "graphs"
    },
    {
      "title": "0/1 Knapsack Problem",
      "id": "dp_4",
      "section": "dynamic-programming"
    },
    {
      "title": "Longest Common Subsequence (LCS)",
      "id": "dp_9",
      "section": "dynamic-programming"
    },
    {
      "title": "Longest Increasing Subsequence (LIS)",
      "id": "dp_10",
      "section": "dynamic-programming"
    },
    {
      "title": "Coin Change Problem",
      "id": "dp_6",
      "section": "dynamic-programming"
    },
    {
      "title": "Print all Subsets of a Set",
      "id": "rec_1",
      "section": "recursion-backtracking"
    },
    {
      "title": "Print all Permutations",
      "id": "rec_2",
      "section": "recursion-backtracking"
    },
    {
      "title": "Merge Overlapping Intervals",
      "id": "gr_7",
      "section": "greedy"
    }
  ]
};

// Expose to window and globalThis in browsers
if (typeof window !== 'undefined') {
  window.THEORY_QUESTIONS = THEORY_QUESTIONS;
  window.BEST_ORDER_ROADMAP = BEST_ORDER_ROADMAP;
}
if (typeof globalThis !== 'undefined') {
  globalThis.THEORY_QUESTIONS = THEORY_QUESTIONS;
  globalThis.BEST_ORDER_ROADMAP = BEST_ORDER_ROADMAP;
}

// CommonJS export for Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { THEORY_QUESTIONS, BEST_ORDER_ROADMAP };
}

// ==========================================================================
// GFG Content Dictionary for Parts 12 to 21
// Authentic GeeksforGeeks Analogies, Step-by-Step Algorithms,
// Top Company Must-Do Practice Problems & Corner Cases
// ==========================================================================

const GFG_PARTS_12_TO_21 = {
  'part-12': {
    gfgAnalogy: 'A Binary Tree is like a corporate management hierarchy or a family genealogy tree: The CEO sits at the very top (Root). Each executive can have at most two direct subordinates (Left and Right Children). Employees with no subordinates are called individual contributors (Leaves). Inorder traversal (Left, Root, Right) is like listening to reports in alphabetical order; Preorder (Root, Left, Right) is the CEO speaking first and delegating downward; Postorder (Left, Right, Root) is bottom-up team rollups where managers report only after their subordinates finish!',
    gfgSteps: [
      { title: 'Recursive Tree Traversal Invariant', desc: 'Base case: if root == null, return. Inorder: recurse(root.left) -> visit(root) -> recurse(root.right).' },
      { title: 'Queue-Based Level Order (BFS)', desc: 'Initialize Queue with root. While queue is non-empty, record levelSize = queue.size(), dequeue that many nodes and enqueue their non-null children.' },
      { title: 'Tree Height & Depth Calculation', desc: 'Compute height = 1 + max(height(root.left), height(root.right)) using bottom-up postorder DFS.' },
      { title: 'Lowest Common Ancestor (LCA)', desc: 'Search left and right subtrees. If both return non-null, root is the LCA! If only one returns non-null, pass that result upward.' }
    ],
    gfgMustDo: [
      { title: 'Lowest Common Ancestor in Binary Tree', diff: 'Medium', companies: ['Amazon', 'Microsoft', 'Google', 'Meta'], trick: 'Postorder DFS: if root == p || root == q return root. If left and right are non-null, return root; else return non-null branch.' },
      { title: 'Diameter of Binary Tree', diff: 'Easy', companies: ['Amazon', 'Google', 'Meta'], trick: 'Postorder traversal computes height: update maxDiameter = max(maxDiameter, leftH + rightH); return 1 + max(leftH, rightH).' },
      { title: 'Binary Tree Maximum Path Sum', diff: 'Hard', companies: ['Google', 'Meta', 'Amazon'], trick: 'Compute max gain from each subtree (ignore negatives with max(0, gain)); update globalMax = max(globalMax, leftGain + rightGain + root.val).' },
      { title: 'Construct Tree from Inorder and Preorder', diff: 'Medium', companies: ['Amazon', 'Microsoft'], trick: 'Preorder first element is root. Find root in Inorder using HashMap to partition left and right subtrees; recurse with index ranges.' }
    ]
  },
  'part-13': {
    gfgAnalogy: 'A Binary Search Tree (BST) is like a meticulously organized medical filing cabinet or a dictionary drawer: Every folder placed to the left has an alphabetical name strictly smaller than the drawer\'s center divider, and every folder to the right has a name strictly larger. When you want to find "Dr. Kumar", you never waste time looking in the left drawer if "Kumar" comes after the divider name "Grover"—you jump straight right, cutting search time in half at every step!',
    gfgSteps: [
      { title: 'BST Invariant Verification', desc: 'For every node, all keys in node.left must be strictly < node.val, and all keys in node.right must be strictly > node.val.' },
      { title: 'Binary Search Insertion', desc: 'Compare target with root.val: if target < root.val go left; if target > root.val go right; insert at the first null position.' },
      { title: 'Inorder Traversal Sorted Property', desc: 'An Inorder traversal (Left, Root, Right) of any valid BST visits nodes in strictly monotonically increasing sorted order.' },
      { title: 'Node Deletion Cases (0, 1, or 2 Children)', desc: 'If leaf: delete directly. If 1 child: bypass node to child. If 2 children: find inorder successor (min of right subtree), copy its value, and recursively delete successor.' }
    ],
    gfgMustDo: [
      { title: 'Validate Binary Search Tree', diff: 'Medium', companies: ['Amazon', 'Microsoft', 'Google'], trick: 'Pass valid bounds (minVal, maxVal) as long parameters: node.val must be strictly between minVal and maxVal, then recurse left and right.' },
      { title: 'Inorder Successor in BST', diff: 'Medium', companies: ['Amazon', 'Microsoft'], trick: 'If node.right exists, successor is min in right subtree; else traverse from root, updating successor = curr whenever curr.val > node.val and moving left.' },
      { title: 'Lowest Common Ancestor in BST', diff: 'Easy', companies: ['Amazon', 'Microsoft', 'Google'], trick: 'If both p and q are smaller than root, go left; if both greater, go right; the first node where they split is their LCA in O(H) time!' },
      { title: 'Kth Smallest Element in a BST', diff: 'Medium', companies: ['Google', 'Amazon', 'Meta'], trick: 'Perform iterative Inorder traversal with stack; decrement k upon each node visit; when k == 0 return curr.val.' }
    ]
  },
  'part-14': {
    gfgAnalogy: 'An AVL Tree is like a self-leveling balancing scale at an old grocery market: If you put too many potatoes on the left pan so that one side hangs more than 1 notch lower than the other (Balance Factor > 1 or < -1), a mechanical spring automatically tilts and swings an arm (Tree Rotation) to re-center the weight! This guarantees the tree never turns into a slow, skewed linked list, keeping lookup time strictly O(log N) no matter how chaotic the inserts are.',
    gfgSteps: [
      { title: 'Balance Factor Calculation', desc: 'For each node, compute Balance Factor BF(node) = height(node.left) - height(node.right). Valid balanced tree requires BF in {-1, 0, 1}.' },
      { title: 'Identify Imbalance Type', desc: 'Upon insertion, trace path upward: LL (Left-Left), RR (Right-Right), LR (Left-Right), or RL (Right-Left).' },
      { title: 'Execute Single Rotation (LL or RR)', desc: 'For LL: Right-rotate parent node. For RR: Left-rotate parent node. Heights are immediately updated in O(1).' },
      { title: 'Execute Double Rotation (LR or RL)', desc: 'For LR: Left-rotate left child, then right-rotate parent. For RL: Right-rotate right child, then left-rotate parent.' }
    ],
    gfgMustDo: [
      { title: 'AVL Tree Insertion & Self-Balancing', diff: 'Hard', companies: ['Amazon', 'Microsoft', 'Google'], trick: 'Perform standard BST insert; recalculate node height; check balance factor; apply LL, RR, LR, or RL rotations to restore balance in O(log N).' },
      { title: 'Check if Binary Tree is Height-Balanced', diff: 'Easy', companies: ['Amazon', 'Google', 'Meta'], trick: 'Bottom-up postorder DFS: return -1 immediately if left or right subtree is unbalanced or |leftH - rightH| > 1; else return 1 + max(leftH, rightH).' },
      { title: 'Convert Sorted Array to Balanced BST', diff: 'Easy', companies: ['Google', 'Amazon', 'Meta'], trick: 'Pick middle element mid = (low + high) / 2 as root; recursively build left subtree from [low, mid-1] and right from [mid+1, high].' }
    ]
  },
  'part-15': {
    gfgAnalogy: 'A Heap (Priority Queue) is like an Emergency Room in a major hospital: Patients are NOT treated in the order they walked through the front door (that would be a regular Queue). Instead, a triage nurse assigns a priority rating. Even if a patient with a minor cough arrived at 9:00 AM, an emergency ambulance arriving at 9:30 AM with a heart attack victim jumps straight to the front of the line! In a Max-Heap, the most critical patient is always ready at index 0 (the root).',
    gfgSteps: [
      { title: 'Complete Binary Tree Array Mapping', desc: 'Store tree in contiguous array: root at index 0. For node at i: left child is at 2i + 1, right child is at 2i + 2, parent is at (i - 1) / 2.' },
      { title: 'Insertion & Heapify-Up (Shift-Up)', desc: 'Append element at the end of the array; compare with parent and swap upward while heap invariant is violated in O(log N).' },
      { title: 'Extraction & Heapify-Down (Shift-Down)', desc: 'Swap root with the last element; pop last element; compare new root with children and swap downward with largest/smallest child.' },
      { title: 'O(N) Linear Time Build-Heap', desc: 'Start at the last non-leaf node (index N/2 - 1) and call heapify-down moving backward to index 0.' }
    ],
    gfgMustDo: [
      { title: 'Find Median from Data Stream (Two Heaps)', diff: 'Hard', companies: ['Google', 'Amazon', 'Microsoft'], trick: 'Maintain Max-Heap for lower half and Min-Heap for upper half. Balance sizes so maxHeap.size() == minHeap.size() (+1); median is root or avg.' },
      { title: 'Top K Frequent Elements', diff: 'Medium', companies: ['Amazon', 'Google', 'Meta'], trick: 'Count frequencies in HashMap; push entries into Min-Heap of size K; pop when size > K. Or use Bucket Sort for O(N) linear time.' },
      { title: 'Merge K Sorted Linked Lists', diff: 'Hard', companies: ['Amazon', 'Google', 'Meta'], trick: 'Insert the head of all K lists into Min-Heap. Repeatedly extract min node, attach to result list, and push next node of extracted list.' },
      { title: 'Kth Largest Element in an Array', diff: 'Medium', companies: ['Amazon', 'Microsoft', 'Google'], trick: 'Maintain Min-Heap of capacity K. For each num: add to heap, if size > k poll(); top of heap is the Kth largest in O(N log K).' }
    ]
  },
  'part-16': {
    gfgAnalogy: 'A Trie (Prefix Tree) is like a smartphone\'s predictive text autocomplete or a dictionary index: When you type "ap" on your mobile keyboard, the phone doesn\'t search millions of words one by one. It follows the "a" branch, then the "p" branch, and immediately sees "apple", "application", and "approach" branching off below! Every letter you type walks down one edge, giving lookup time that depends only on the length of the word (L), completely independent of how many millions of words are stored!',
    gfgSteps: [
      { title: 'Trie Node Structure Definition', desc: 'Each node holds an array of 26 child pointers (children[26] for \'a\'-\'z\') and a boolean flag isEndOfWord.' },
      { title: 'Word Insertion Algorithm', desc: 'For each character in word, calculate index = char - \'a\'. If children[index] is null, instantiate new TrieNode; advance pointer.' },
      { title: 'Complete Word Search', desc: 'Traverse down character by character. If any child pointer is null, return false. At word end, return curr.isEndOfWord.' },
      { title: 'Prefix Search (startsWith)', desc: 'Identical to word search, but returns true as long as the prefix path exists, regardless of the isEndOfWord flag.' }
    ],
    gfgMustDo: [
      { title: 'Implement Trie (Prefix Tree)', diff: 'Medium', companies: ['Google', 'Amazon', 'Microsoft'], trick: 'Implement insert, search, and startsWith using TrieNode with children[26] array and boolean isEndOfWord in O(L) time.' },
      { title: 'Maximum XOR of Two Numbers in an Array', diff: 'Medium', companies: ['Google', 'Amazon'], trick: 'Build bitwise 0/1 Trie for 32-bit binary integers. For each number, greedily choose the opposite bit branch to maximize XOR product.' },
      { title: 'Word Search II (Boggle with Trie)', diff: 'Hard', companies: ['Amazon', 'Microsoft', 'Google'], trick: 'Insert all dictionary words into Trie. Run 2D matrix DFS backtracking; prune recursion paths immediately if prefix not in Trie.' },
      { title: 'Design Add and Search Words Data Structure', diff: 'Medium', companies: ['Meta', 'Amazon'], trick: 'Implement wildcard \'.\' search: if char is \'.\', branch recursively into all 26 non-null children; else follow exact char index.' }
    ]
  },
  'part-17': {
    gfgAnalogy: 'A Graph is like social media networks or airline flight maps: Facebook friendships form an Undirected Graph (both parties are mutual friends). Twitter/Instagram follows form a Directed Graph (you follow Elon Musk, but he does not follow you back). BFS (Breadth-First Search) is like a ripple in a pond or a viral meme spreading: it visits all immediate 1-hop friends first, then 2-hop friends, guaranteeing the shortest path in unweighted networks. DFS (Depth-First Search) is like exploring an uncharted cave tunnel: you walk as deep as possible down one dark corridor until you hit a dead end before backtracking!',
    gfgSteps: [
      { title: 'Graph Representation Choice', desc: 'Use Adjacency List (List<Integer>[] or Map<Integer, List<Integer>>) for sparse graphs (E << V²), saving memory O(V + E).' },
      { title: 'BFS Traversal with Visited Set', desc: 'Initialize Queue and visited[] boolean array. Enqueue start; while queue non-empty, dequeue u, iterate neighbors v, and enqueue unvisited.' },
      { title: 'DFS Recursive Exploration', desc: 'Mark curr node visited; for each unvisited neighbor, recursively call dfs(neighbor, visited).' },
      { title: 'Cycle Detection Mechanics', desc: 'Undirected: cycle if neighbor visited and neighbor != parent. Directed: cycle if neighbor is in active recursion stack (inStack[v] == true).' }
    ],
    gfgMustDo: [
      { title: 'Number of Islands (Connected Components)', diff: 'Medium', companies: ['Amazon', 'Google', 'Meta'], trick: 'Iterate matrix: whenever \'1\' found, increment island count and trigger DFS/BFS flood fill to flip all connected \'1\'s to \'0\'s.' },
      { title: 'Course Schedule I & II (Topological Sort)', diff: 'Medium', companies: ['Google', 'Amazon', 'Meta'], trick: 'Build graph with in-degree array. Push nodes with in-degree 0 into Queue (Kahn\'s algorithm). If processed count == V, no cycle!' },
      { title: 'Word Ladder (Shortest Transformation Sequence)', diff: 'Hard', companies: ['Amazon', 'Google', 'Meta'], trick: 'Shortest path in unweighted graph => BFS! For each word, try all 26 character mutations; match against wordSet and push to queue.' },
      { title: 'Clone Graph', diff: 'Medium', companies: ['Meta', 'Google', 'Amazon'], trick: 'Use HashMap<Node, Node> to map original nodes to their cloned copies; traverse using BFS or DFS connecting clone edges.' }
    ]
  },
  'part-18': {
    gfgAnalogy: 'Shortest Path and Minimum Spanning Trees (MST) solve two of the most critical real-world engineering challenges: Dijkstra\'s algorithm is like Google Maps finding the fastest driving route from Mumbai to Delhi avoiding traffic delays. Kruskal\'s and Prim\'s MST algorithms are like a national telecom company laying high-speed fiber-optic cables connecting 100 cities: they don\'t care about the fastest individual route between two cities; their only goal is to connect ALL 100 cities together using the absolute minimum total miles of cable!',
    gfgSteps: [
      { title: 'Dijkstra\'s Greedy Relaxation', desc: 'Maintain dist[] array initialized to infinity. Use Min-Heap storing (cost, u). Extract min, relax neighbors: if dist[u] + w < dist[v], update and push.' },
      { title: 'Bellman-Ford Dynamic Edge Relaxation', desc: 'Relax all E edges V-1 times. On the V-th pass, if any edge relaxes further, a negative weight cycle exists!' },
      { title: 'Kruskal\'s MST (Greedy Edge Sorting + DSU)', desc: 'Sort all edges by ascending weight. Iterate edges: if find(u) != find(v), union(u, v) and add edge to MST. Discards cycle edges.' },
      { title: 'Prim\'s MST (Cut Property)', desc: 'Start at any vertex; maintain Min-Heap of crossing edges. Greedily extract cheapest edge leading to an unvisited vertex.' }
    ],
    gfgMustDo: [
      { title: 'Dijkstra\'s Shortest Path Algorithm', diff: 'Medium', companies: ['Amazon', 'Microsoft', 'Google'], trick: 'PriorityQueue stores int[]{dist, node}. If d > dist[u] continue; for each edge relax dist[v] = dist[u] + weight; O((V+E) log V).' },
      { title: 'Network Delay Time', diff: 'Medium', companies: ['Google', 'Amazon'], trick: 'Standard Dijkstra from source node K. Find max value in dist array; if any node unreachable (dist == inf) return -1.' },
      { title: 'Min Cost to Connect All Points (Kruskal/Prim)', diff: 'Medium', companies: ['Google', 'Amazon'], trick: 'Generate Manhattan distance edges between all pairs. Apply Kruskal\'s with DSU or Prim\'s algorithm to build MST in O(E log E).' },
      { title: 'Cheapest Flights Within K Stops', diff: 'Medium', companies: ['Google', 'Amazon', 'Meta'], trick: 'Modified Bellman-Ford: run K+1 relaxation steps using a clone of previous dist array to prevent using more than K stops.' }
    ]
  },
  'part-19': {
    gfgAnalogy: 'Dynamic Programming is like the famous math joke: Write "1 + 1 + 1 + 1 + 1" on a piece of paper and ask someone what it equals. They count: "5!". Now write another "+ 1" at the end and ask what it equals now. They immediately answer "6!" without recounting the first five numbers. Why? Because they remembered (memoized) the previous solution! Dynamic Programming is simply remembering the answers to smaller subproblems so you never solve the exact same calculation twice!',
    gfgSteps: [
      { title: 'Identify Optimal Substructure & Overlapping Subproblems', desc: 'Verify if the problem can be broken into recursive subproblems whose optimal solutions combine to solve the larger problem.' },
      { title: 'Define State Transition Recurrence', desc: 'Formulate dp[i] or dp[i][j] representing the optimal answer for prefix or sub-problem (e.g., dp[i] = max(dp[i-1], val + dp[i-wt])).' },
      { title: 'Top-Down Memoization (Recursion + Cache)', desc: 'Write intuitive recursive solution; before computing, check memo[state]; before returning, save result in memo[state].' },
      { title: 'Bottom-Up Tabulation with Space Optimization', desc: 'Fill DP table iteratively from base cases upward. If dp[i] only depends on dp[i-1], compress table from O(N) to O(1) space!' }
    ],
    gfgMustDo: [
      { title: '0/1 Knapsack Problem', diff: 'Medium', companies: ['Amazon', 'Microsoft', 'Flipkart'], trick: 'Bottom-up DP: dp[w] = max(dp[w], val[i] + dp[w - wt[i]]). Iterate capacity w backwards from W down to wt[i] for O(W) space!' },
      { title: 'Longest Common Subsequence (LCS)', diff: 'Medium', companies: ['Amazon', 'Microsoft', 'Google'], trick: 'If s1[i-1] == s2[j-1]: dp[i][j] = 1 + dp[i-1][j-1]; else dp[i][j] = max(dp[i-1][j], dp[i][j-1]).' },
      { title: 'Coin Change (Minimum Coins)', diff: 'Medium', companies: ['Amazon', 'Microsoft', 'Google'], trick: 'Unbounded knapsack: dp[a] = min(dp[a], 1 + dp[a - coin]). Initialize dp array with amount + 1; answer is dp[amount].' },
      { title: 'Longest Increasing Subsequence (LIS)', diff: 'Medium', companies: ['Google', 'Meta', 'Amazon'], trick: 'DP in O(N²) or Patience Sorting with Binary Search (tail array) in O(N log N) using Collections.binarySearch.' }
    ]
  },
  'part-20': {
    gfgAnalogy: 'A Greedy Algorithm is like a cashier dispensing change for 87 rupees using the fewest bills possible: The cashier greedily grabs the largest denomination bill that fits (a 50-rupee note), then the next largest (a 20-rupee note), then a 10-rupee note, a 5-rupee coin, and two 1-rupee coins. Bit manipulation is like an electrical control panel with 32 toggling light switches: instead of storing 32 heavy objects, each single switch (bit) stores on/off state with zero wasted energy!',
    gfgSteps: [
      { title: 'Greedy Choice Property Proof', desc: 'Prove that making the locally optimal choice at each step never invalidates reaching the global optimum (exchange argument).' },
      { title: 'Sorting for Greedy Sequencing', desc: 'Most greedy algorithms require sorting elements upfront by deadlines, finish times, or profit-to-weight ratios.' },
      { title: 'Bitwise Primitive Operations', desc: 'Master bitwise operators: AND (&), OR (|), XOR (^), NOT (~), Left Shift (<<), and Unsigned Right Shift (>>>).' },
      { title: 'Bitmask Subsets & State Representation', desc: 'Use integer bitmask where i-th bit set to 1 indicates presence of element i in the current subset (iterates 0 to 2^N - 1).' }
    ],
    gfgMustDo: [
      { title: 'Activity Selection / Non-Overlapping Intervals', diff: 'Medium', companies: ['Amazon', 'Google', 'Meta'], trick: 'Sort intervals by finish time ascending. Greedily pick the next interval whose start time >= finish time of previously chosen interval.' },
      { title: 'Gas Station (Circular Tour)', diff: 'Medium', companies: ['Amazon', 'Google', 'Microsoft'], trick: 'If totalGas < totalCost, impossible (return -1). Maintain currentSurplus: if it drops below 0, reset start = i + 1 in O(N).' },
      { title: 'Single Number (XOR Cancellation)', diff: 'Easy', companies: ['Amazon', 'Google', 'Meta'], trick: 'XOR all numbers together: a ^ a = 0 and a ^ 0 = a. Duplicate pairs cancel out to 0, leaving only the single unique number in O(1) space!' },
      { title: 'Counting Bits (Brian Kernighan\'s Trick)', diff: 'Easy', companies: ['Google', 'Apple', 'Meta'], trick: 'Clear lowest set bit using n = n & (n - 1) in a loop until n becomes 0; loop runs exactly the number of set bits.' }
    ]
  },
  'part-21': {
    gfgAnalogy: 'Disjoint Set Union (DSU) is like tracking student friend groups on a college campus: At orientation, all 500 students stand alone (500 separate sets). Whenever Alice and Bob become friends, their entire friend groups merge under one chosen group leader (Union). If someone asks, "Are Charlie and Dave in the same social group?", you simply ask who Charlie\'s leader is and who Dave\'s leader is—if both point to the same leader, they belong to the same group (Find with Path Compression in virtually O(1) time)!',
    gfgSteps: [
      { title: 'Parent Array & Rank Initialization', desc: 'Initialize parent[i] = i (each element is its own representative) and rank[i] = 0 for all N elements.' },
      { title: 'Find with Path Compression', desc: 'Find root representative recursively: parent[i] = find(parent[i]). Flattens the tree so all nodes point directly to root in O(α(N)).' },
      { title: 'Union by Rank / Size', desc: 'Attach tree with smaller rank under root of larger rank. If ranks are equal, attach one and increment its rank by 1.' },
      { title: 'Cycle & Connectivity Testing', desc: 'For an edge (u, v): if find(u) == find(v), adding this edge creates a cycle; else union(u, v) merges their components.' }
    ],
    gfgMustDo: [
      { title: 'Redundant Connection (Cycle in Undirected Graph)', diff: 'Medium', companies: ['Google', 'Amazon', 'Meta'], trick: 'Iterate edges: if find(u) == find(v), this edge creates a cycle and is redundant; else union(u, v). Returns answer in O(N α(N)).' },
      { title: 'Number of Connected Components in Undirected Graph', diff: 'Medium', companies: ['Amazon', 'Microsoft', 'Google'], trick: 'Initialize count = n. For each valid edge (u, v), if union(u, v) succeeds, decrement count--; return count.' },
      { title: 'Accounts Merge', diff: 'Medium', companies: ['Google', 'Meta', 'Amazon'], trick: 'Map each email to an integer ID and account owner. Union emails belonging to the same account; group by root parent and sort.' },
      { title: 'Range Sum Query - Mutable (Segment Tree / Fenwick)', diff: 'Medium', companies: ['Google', 'Amazon'], trick: 'Use Binary Indexed Tree (Fenwick Tree) or Segment Tree for point update and prefix range sum queries in O(log N) time.' }
    ]
  }
};

module.exports = { GFG_PARTS_12_TO_21 };

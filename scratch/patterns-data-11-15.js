// Patterns 11 to 15: Combinatorial Search, Disjoint Sets, and Heaps

const PATTERNS_11_TO_15 = [
  {
    id: "pattern-11",
    num: "11",
    title: "Backtracking Pattern",
    videoFeatured: true,
    category: "recursion",
    difficulty: "Hard",
    frequency: "Very High (FAANG 92%)",
    tagline: "Systematically explore candidate solutions along a decision tree, abandoning ('backtracking') dead branches.",
    mentalModel: "Think of Backtracking as Controlled DFS with Undo: Choose an option, Explore its recursive consequences, and then Un-choose (revert state) so other possibilities can be tested. Whenever a partial candidate cannot lead to a valid full solution, we prune the search branch immediately.",
    triggerKeywords: [
      "Find all possible subsets, permutations, or combinations",
      "N-Queens problem / Sudoku Solver",
      "Generate all valid parentheses",
      "Word Search / Palindrome Partitioning",
      "Partition array into K equal-sum subsets"
    ],
    variations: [
      {
        name: "Subsets (Power Set)",
        desc: "At each index: choice to include element or exclude element. Branching factor: 2^N."
      },
      {
        name: "Permutations",
        desc: "Order matters. Swap elements or use a boolean `used[]` array. Total solutions: N!."
      },
      {
        name: "Constraint Satisfaction (Sudoku, N-Queens)",
        desc: "Prune heavily with `isValid()` checks before recursing."
      }
    ],
    steps: [
      { title: "Define State & Path", desc: "Pass accumulator: `List<Integer> currentPath, List<List<Integer>> result`." },
      { title: "Base Case Check", desc: "If candidate meets goals (e.g., path length equals target or all rows placed), add snapshot `new ArrayList<>(currentPath)` to result." },
      { title: "Candidate Loop", desc: "Iterate over choices available at this decision level." },
      { title: "Choose -> Explore -> Backtrack", desc: "1. Choose: `currentPath.add(x)`. 2. Explore: `backtrack(nextIndex)`. 3. Backtrack (Undo): `currentPath.remove(currentPath.size() - 1)`." }
    ],
    asciiDiagram: `
Backtracking Decision Tree (Subsets of [1, 2]):
                  [ ] (Root)
               /        \\
        Pick 1           Don't Pick 1
         [1]                 [ ]
        /   \\              /     \\
   Pick 2    Don't Pick 2 Pick 2   Don't Pick 2
   [1, 2]       [1]        [2]         [ ]

Backtrack step removes '2' after exploring [1, 2] to allow [1]!
`,
    templates: {
      java: `public class BacktrackingTemplate {
    // 1. Subsets (Power Set)
    public List<List<Integer>> subsets(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();
        generateSubsets(0, nums, new ArrayList<>(), result);
        return result;
    }

    private void generateSubsets(int start, int[] nums, List<Integer> current, List<List<Integer>> result) {
        result.add(new ArrayList<>(current)); // Capture current subset
        for (int i = start; i < nums.length; i++) {
            current.add(nums[i]);                  // 1. Choose
            generateSubsets(i + 1, nums, current, result); // 2. Explore
            current.remove(current.size() - 1);    // 3. Backtrack (Undo)
        }
    }

    // 2. Permutations
    public List<List<Integer>> permute(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();
        findPermutations(nums, new boolean[nums.length], new ArrayList<>(), result);
        return result;
    }

    private void findPermutations(int[] nums, boolean[] used, List<Integer> current, List<List<Integer>> result) {
        if (current.size() == nums.length) {
            result.add(new ArrayList<>(current));
            return;
        }
        for (int i = 0; i < nums.length; i++) {
            if (used[i]) continue;
            used[i] = true;
            current.add(nums[i]);
            findPermutations(nums, used, current, result);
            current.remove(current.size() - 1); // Undo choice
            used[i] = false;                    // Undo visited
        }
    }
}`,
      cpp: `void generateSubsets(int start, vector<int>& nums, vector<int>& current, vector<vector<int>>& result) {
    result.push_back(current);
    for (int i = start; i < nums.size(); i++) {
        current.push_back(nums[i]);
        generateSubsets(i + 1, nums, current, result);
        current.pop_back(); // Backtrack
    }
}`,
      python: `def subsets(nums: list[int]) -> list[list[int]]:
    result = []
    def backtrack(start: int, path: list[int]):
        result.append(list(path))
        for i in range(start, len(nums)):
            path.append(nums[i])
            backtrack(i + 1, path)
            path.pop() # Backtrack
    backtrack(0, [])
    return result`,
      javascript: `function subsets(nums) {
    const result = [];
    function backtrack(start, path) {
        result.push([...path]);
        for (let i = start; i < nums.length; i++) {
            path.push(nums[i]);
            backtrack(i + 1, path);
            path.pop(); // Backtrack
        }
    }
    backtrack(0, []);
    return result;
}`
    },
    dryRun: {
      problem: "Subsets of nums = [1, 2]",
      headers: ["Stack Depth", "Loop Index i", "Action", "Current Path", "Result Accumulated"],
      rows: [
        ["0", "—", "Entry", "[]", "[[]]"],
        ["1", "i = 0 (1)", "Push 1", "[1]", "[[], [1]]"],
        ["2", "i = 1 (2)", "Push 2", "[1, 2]", "[[], [1], [1, 2]]"],
        ["1", "i = 0", "Pop 2 (Backtrack)", "[1]", "—"],
        ["0", "—", "Pop 1 (Backtrack)", "[]", "—"],
        ["1", "i = 1 (2)", "Push 2", "[2]", "[[], [1], [1, 2], [2]]"]
      ]
    },
    complexity: {
      best: "O(2^N)",
      average: "O(N * 2^N)",
      worst: "O(N * N!) for permutations",
      auxSpace: "O(N) recursion stack"
    },
    benchmarkProblems: [
      { title: "Print all Subsets (Power Set)", id: "rec_1", diff: "medium" },
      { title: "Print all Permutations", id: "rec_2", diff: "medium" },
      { title: "Combination Sum", id: "rec_3", diff: "medium" },
      { title: "N-Queens Problem", id: "rec_4", diff: "hard" },
      { title: "Sudoku Solver", id: "rec_6", diff: "hard" }
    ],
    pitfalls: [
      "Aliasing Bug: adding `result.add(current)` instead of a deep clone `result.add(new ArrayList<>(current))` in Java/Python (results in list of empty lists).",
      "Forgetting to undo BOTH the path and the visited state (`used[i] = false`).",
      "Duplicate permutations: failing to sort and skip `if (i > start && nums[i] == nums[i - 1]) continue`."
    ]
  },
  {
    id: "pattern-12",
    num: "12",
    title: "Disjoint Set Union (DSU / Union-Find) Pattern",
    videoFeatured: true,
    category: "graphs",
    difficulty: "Medium",
    frequency: "High (FAANG 90%)",
    tagline: "Near-instantaneous O(α(N)) grouping, cycle detection, and connectivity testing.",
    mentalModel: "DSU partitions N elements into disjoint sets. It supports two primary operations: 1) `find(x)`: identifies which group element x belongs to, and 2) `union(x, y)`: merges the groups of x and y. With Path Compression and Union by Rank, tree heights remain essentially <= 4, giving an inverse Ackermann complexity O(α(N)) that is practically constant O(1) for any real-world input.",
    triggerKeywords: [
      "Dynamic graph connectivity",
      "Detect cycle in an undirected graph without DFS",
      "Number of connected components",
      "Kruskal's Minimum Spanning Tree",
      "Redundant Connection / Accounts Merge"
    ],
    variations: [
      {
        name: "Path Compression",
        desc: "During `find(i)`, point every traversed node directly to root: `parent[i] = find(parent[i])`."
      },
      {
        name: "Union by Rank / Size",
        desc: "Always attach the smaller tree under the root of the larger tree to keep depth minimal."
      }
    ],
    steps: [
      { title: "Initialize Disjoint Array", desc: "Set `parent[i] = i` and `rank[i] = 0` for all elements `0..N-1`." },
      { title: "Find with Path Compression", desc: "Recursively find root: `if (parent[i] != i) parent[i] = find(parent[i]); return parent[i];`." },
      { title: "Union with Rank Checking", desc: "Find roots of X and Y. If `rootX == rootY`, they already share a group (adding this edge creates a cycle!)." },
      { title: "Merge Groups", desc: "If `rank[rootX] < rank[rootY]`, set `parent[rootX] = rootY`. Else `parent[rootY] = rootX`." }
    ],
    asciiDiagram: `
Path Compression & Union by Rank:
Before Find(4):                 After Find(4) with Path Compression:
       1                                1
       |                             /  |  \\
       2                            2   3   4   (Tree height flattened to 1!)
       |
       3
       |
       4
`,
    templates: {
      java: `public class DSUTemplate {
    static class DSU {
        int[] parent;
        int[] rank;
        int components;

        public DSU(int n) {
            parent = new int[n];
            rank = new int[n];
            components = n;
            for (int i = 0; i < n; i++) parent[i] = i;
        }

        // Find with Path Compression
        public int find(int i) {
            if (parent[i] != i) {
                parent[i] = find(parent[i]); // Path compression
            }
            return parent[i];
        }

        // Union by Rank - Returns false if already in same set (Cycle!)
        public boolean union(int x, int y) {
            int rootX = find(x), rootY = find(y);
            if (rootX == rootY) return false; // Cycle detected!

            if (rank[rootX] < rank[rootY]) {
                parent[rootX] = rootY;
            } else if (rank[rootX] > rank[rootY]) {
                parent[rootY] = rootX;
            } else {
                parent[rootY] = rootX;
                rank[rootX]++;
            }
            components--;
            return true;
        }
    }
}`,
      cpp: `class DSU {
    vector<int> parent, rank;
public:
    DSU(int n) : parent(n), rank(n, 0) {
        iota(parent.begin(), parent.end(), 0);
    }
    int find(int i) {
        if (parent[i] != i) parent[i] = find(parent[i]);
        return parent[i];
    }
    bool unite(int x, int y) {
        int rx = find(x), ry = find(y);
        if (rx == ry) return false;
        if (rank[rx] < rank[ry]) parent[rx] = ry;
        else if (rank[rx] > rank[ry]) parent[ry] = rx;
        else { parent[ry] = rx; rank[rx]++; }
        return true;
    }
};`,
      python: `class DSU:
    def __init__(self, n: int):
        self.parent = list(range(n))
        self.rank = [0] * n

    def find(self, i: int) -> int:
        if self.parent[i] != i:
            self.parent[i] = self.find(self.parent[i])
        return self.parent[i]

    def union(self, x: int, y: int) -> bool:
        rx, ry = self.find(x), self.find(y)
        if rx == ry:
            return False # Cycle
        if self.rank[rx] < self.rank[ry]:
            self.parent[rx] = ry
        elif self.rank[rx] > self.rank[ry]:
            self.parent[ry] = rx
        else:
            self.parent[ry] = rx
            self.rank[rx] += 1
        return True`,
      javascript: `class DSU {
    constructor(n) {
        this.parent = Array.from({ length: n }, (_, i) => i);
        this.rank = new Array(n).fill(0);
    }
    find(i) {
        if (this.parent[i] !== i) {
            this.parent[i] = this.find(this.parent[i]);
        }
        return this.parent[i];
    }
    union(x, y) {
        const rx = this.find(x), ry = this.find(y);
        if (rx === ry) return false;
        if (this.rank[rx] < this.rank[ry]) this.parent[rx] = ry;
        else if (this.rank[rx] > this.rank[ry]) this.parent[ry] = rx;
        else { this.parent[ry] = rx; this.rank[rx]++; }
        return true;
    }
}`
    },
    dryRun: {
      problem: "Connect edges [[0, 1], [1, 2], [0, 2]] (3 nodes)",
      headers: ["Edge", "find(u)", "find(v)", "Same Root?", "Action Taken"],
      rows: [
        ["(0, 1)", "find(0) = 0", "find(1) = 1", "No", "Union: parent[1] = 0"],
        ["(1, 2)", "find(1) = 0", "find(2) = 2", "No", "Union: parent[2] = 0"],
        ["(0, 2)", "find(0) = 0", "find(2) = 0", "YES (Both root 0!)", "CYCLE DETECTED! Redundant Edge!"]
      ]
    },
    complexity: {
      best: "O(1)",
      average: "O(α(N)) ≈ O(1)",
      worst: "O(α(N)) inverse Ackermann",
      auxSpace: "O(N) for parent and rank arrays"
    },
    benchmarkProblems: [
      { title: "Disjoint Set Union (DSU)", id: "graph_14", diff: "medium" },
      { title: "Kruskal's Algorithm (MST)", id: "graph_15", diff: "hard" },
      { title: "Redundant Connection", id: "graph_4", diff: "medium" },
      { title: "Number of Provinces", id: "graph_1", diff: "medium" }
    ],
    pitfalls: [
      "Omitting path compression: degenerates trees into linear linked lists with O(N) operations.",
      "Unioning without checking if roots are already equal (causes component count miscalculation).",
      "Using DSU for directed cycle detection (standard DSU only works on undirected edges; directed graphs need topological sort or 3-color DFS)."
    ]
  },
  {
    id: "pattern-13",
    num: "13",
    title: "Monotonic Stack / Queue Pattern",
    videoFeatured: false,
    category: "stacks",
    difficulty: "Medium",
    frequency: "Extremely High (FAANG 95%)",
    tagline: "Maintain elements in strictly monotonic (increasing/decreasing) order to answer range visibility queries in O(N).",
    mentalModel: "When a problem asks for the 'Next Greater Element' or 'Previous Smaller Element', a brute-force search scans O(N) ahead for every index (O(N²)). A Monotonic Stack keeps only unresolved elements in sorted order. When a new incoming element violates monotonicity, it serves as the 'answer' for all smaller elements waiting on the stack, popping them in a single batch.",
    triggerKeywords: [
      "Next Greater Element / Next Smaller Element",
      "Daily Temperatures / Stock Span",
      "Largest Rectangle in Histogram",
      "Trapping Rain Water (stack approach)",
      "Sliding Window Maximum (Monotonic Deque)"
    ],
    variations: [
      {
        name: "Monotonic Decreasing Stack",
        desc: "Elements decrease from bottom to top. Used to find the Next Greater Element (new larger element pops smaller ones)."
      },
      {
        name: "Monotonic Increasing Stack",
        desc: "Elements increase from bottom to top. Used to find the Next Smaller Element or Histogram boundaries."
      },
      {
        name: "Monotonic Deque",
        desc: "Double-ended queue maintaining decreasing order. Front element is always current window maximum in O(1)."
      }
    ],
    steps: [
      { title: "Initialize Stack", desc: "Stack stores indices (prefer indices over values to compute distances/widths)." },
      { title: "Encounter Incoming Element", desc: "For each `nums[i]`: compare with top of stack." },
      { title: "Pop Violating Elements", desc: "While `!stack.isEmpty() && nums[i] > nums[stack.peek()]`: pop top index `idx` and record `result[idx] = nums[i]`." },
      { title: "Push Current Index", desc: "Push `i` to stack to await its own future greater element." }
    ],
    asciiDiagram: `
Monotonic Decreasing Stack (Next Greater Element on [2, 1, 2, 4]):
  Index 0 (val 2): Stack = [2]
  Index 1 (val 1): Stack = [2, 1] (1 < 2, valid monotonic decrease)
  Index 2 (val 2): 2 > top(1)! Pop 1, NGE for 1 is 2! Push 2. Stack = [2, 2]
  Index 3 (val 4): 4 > top(2)! Pop 2, NGE is 4. 4 > top(2)! Pop 2, NGE is 4.
  Final Answers: 2->4, 1->2, 2->4, 4->-1 in O(N) single pass!
`,
    templates: {
      java: `public class MonotonicStackTemplate {
    // Next Greater Element I
    public int[] nextGreaterElements(int[] nums) {
        int n = nums.length;
        int[] result = new int[n];
        Arrays.fill(result, -1);
        Deque<Integer> stack = new ArrayDeque<>(); // Stores indices

        for (int i = 0; i < n; i++) {
            while (!stack.isEmpty() && nums[i] > nums[stack.peek()]) {
                int poppedIndex = stack.pop();
                result[poppedIndex] = nums[i]; // nums[i] is next greater
            }
            stack.push(i);
        }
        return result;
    }
}`,
      cpp: `vector<int> nextGreaterElements(vector<int>& nums) {
    int n = nums.size();
    vector<int> result(n, -1);
    stack<int> st;
    for (int i = 0; i < n; i++) {
        while (!st.empty() && nums[i] > nums[st.top()]) {
            result[st.top()] = nums[i];
            st.pop();
        }
        st.push(i);
    }
    return result;
}`,
      python: `def next_greater_elements(nums: list[int]) -> list[int]:
    result = [-1] * len(nums)
    stack = [] # Stores indices
    for i, x in enumerate(nums):
        while stack and x > nums[stack[-1]]:
            popped_idx = stack.pop()
            result[popped_idx] = x
        stack.append(i)
    return result`,
      javascript: `function nextGreaterElements(nums) {
    const result = new Array(nums.length).fill(-1);
    const stack = [];
    for (let i = 0; i < nums.length; i++) {
        while (stack.length > 0 && nums[i] > nums[stack[stack.length - 1]]) {
            const poppedIdx = stack.pop();
            result[poppedIdx] = nums[i];
        }
        stack.push(i);
    }
    return result;
}`
    },
    dryRun: {
      problem: "Next Greater Element on nums = [4, 5, 2, 10]",
      headers: ["Index i", "Nums[i]", "Stack Before", "Pops & Assignments", "Stack After"],
      rows: [
        ["0", "4", "[]", "None", "[0 (val 4)]"],
        ["1", "5", "[0]", "5 > 4 ==> result[0] = 5", "[1 (val 5)]"],
        ["2", "2", "[1]", "2 < 5 (No pop)", "[1 (val 5), 2 (val 2)]"],
        ["3", "10", "[1, 2]", "10 > 2 ==> res[2]=10; 10 > 5 ==> res[1]=10", "[3 (val 10)]"],
        ["End", "—", "[3]", "Stack remaining get -1", "Final: [5, 10, 10, -1]"]
      ]
    },
    complexity: {
      best: "O(N)",
      average: "O(N)",
      worst: "O(N) each element pushed/popped at most once",
      auxSpace: "O(N) stack size"
    },
    benchmarkProblems: [
      { title: "Next Greater Element", id: "sq_6", diff: "medium" },
      { title: "Largest Rectangle in Histogram", id: "sq_8", diff: "hard" },
      { title: "Sliding Window Maximum", id: "sq_10", diff: "hard" },
      { title: "Daily Temperatures", id: "sq_11", diff: "medium" }
    ],
    pitfalls: [
      "Storing values instead of indices in stack (indices allow calculating distance `i - poppedIndex`).",
      "Using `>` vs `>=`: determine whether strictly greater or greater-or-equal is required.",
      "Circular array problems: forgetting to run loop up to `2 * N - 1` with modulo `i % N`."
    ]
  },
  {
    id: "pattern-14",
    num: "14",
    title: "Top 'K' Elements (Heap / Priority Queue) Pattern",
    videoFeatured: false,
    category: "heaps",
    difficulty: "Medium",
    frequency: "Very High (FAANG 94%)",
    tagline: "Maintain a bounded Min-Heap or Max-Heap of size K to find extreme elements in O(N log K) time.",
    mentalModel: "Sorting an array takes O(N log N). But if we only need the top K largest elements, sorting the entire array does unnecessary work. By feeding elements through a Min-Heap of fixed capacity K, any element smaller than the top K is ignored. The heap root always represents the K-th boundary.",
    triggerKeywords: [
      "Find K largest or K smallest elements",
      "Top K frequent elements / words",
      "K closest points to origin",
      "Sort characters by frequency",
      "Connect ropes with minimum cost"
    ],
    variations: [
      {
        name: "K Largest Elements -> Min-Heap",
        desc: "Keep a Min-Heap of size K. When heap exceeds K, `poll()` the smallest. The remaining K elements are the largest!"
      },
      {
        name: "K Smallest Elements -> Max-Heap",
        desc: "Keep a Max-Heap of size K. When heap exceeds K, `poll()` the largest. The remaining K elements are the smallest."
      }
    ],
    steps: [
      { title: "Choose Heap Orientation", desc: "For K largest: use Min-Heap (`PriorityQueue<Integer> pq = new PriorityQueue<>()`)." },
      { title: "Iterate Elements", desc: "Add element `x` into heap." },
      { title: "Cap at Size K", desc: "If `pq.size() > k`, evict root: `pq.poll()`." },
      { title: "Extract Results", desc: "The top of the Min-Heap is the K-th largest element in O(1) time." }
    ],
    asciiDiagram: `
Top K=3 Largest via Min-Heap:
Stream: [3, 10, 5, 20, 1]

1. Add 3, 10, 5:   Heap = [3, 10, 5] (size 3)
2. Add 20:         Heap = [3, 5, 10, 20] (size 4 > 3!)
                   Evict Root (3)! Heap becomes: [5, 10, 20]
3. Add 1:          Heap = [1, 5, 10, 20] (size 4 > 3!)
                   Evict Root (1)! Heap becomes: [5, 10, 20]

Top 3 Largest = [5, 10, 20]. 3rd Largest = Root (5) in O(N log K)!
`,
    templates: {
      java: `public class TopKTemplate {
    // Kth Largest Element in an Array
    public int findKthLargest(int[] nums, int k) {
        // Min-heap keeps largest K elements; root is the Kth largest
        PriorityQueue<Integer> minHeap = new PriorityQueue<>(k);

        for (int x : nums) {
            minHeap.offer(x);
            if (minHeap.size() > k) {
                minHeap.poll(); // Evict smallest
            }
        }
        return minHeap.peek();
    }
}`,
      cpp: `int findKthLargest(vector<int>& nums, int k) {
    priority_queue<int, vector<int>, greater<int>> minHeap;
    for (int x : nums) {
        minHeap.push(x);
        if (minHeap.size() > k) minHeap.pop();
    }
    return minHeap.top();
}`,
      python: `import heapq

def find_kth_largest(nums: list[int], k: int) -> int:
    min_heap = []
    for x in nums:
        heapq.heappush(min_heap, x)
        if len(min_heap) > k:
            heapq.heappop(min_heap)
    return min_heap[0]`,
      javascript: `// In JavaScript: can use a sorted array or heap implementation
function findKthLargest(nums, k) {
    nums.sort((a, b) => b - a);
    return nums[k - 1];
}`
    },
    dryRun: {
      problem: "Find 2nd Largest in [3, 2, 1, 5, 6, 4] with K = 2",
      headers: ["Number", "Heap After Push", "Heap Size", "Action", "Current 2 Largest"],
      rows: [
        ["3", "[3]", "1", "Keep", "[3]"],
        ["2", "[2, 3]", "2", "Keep (Cap reached)", "[2, 3]"],
        ["1", "[1, 2, 3]", "3 > 2", "Evict root 1", "[2, 3]"],
        ["5", "[2, 3, 5]", "3 > 2", "Evict root 2", "[3, 5]"],
        ["6", "[3, 5, 6]", "3 > 2", "Evict root 3", "[5, 6]"],
        ["4", "[4, 5, 6]", "3 > 2", "Evict root 4", "[5, 6]"],
        ["Answer", "—", "2", "Root = 5", "2nd Largest is 5!"]
      ]
    },
    complexity: {
      best: "O(N log K)",
      average: "O(N log K)",
      worst: "O(N log K) vastly superior to O(N log N) when K << N",
      auxSpace: "O(K) memory for heap"
    },
    benchmarkProblems: [
      { title: "Kth Largest Element in Array", id: "heap_3", diff: "medium" },
      { title: "Top K Frequent Elements", id: "heap_4", diff: "medium" },
      { title: "Merge K Sorted Lists", id: "heap_5", diff: "hard" }
    ],
    pitfalls: [
      "Counter-intuitive orientation: using Max-Heap for K-largest (requires O(N) space) instead of Min-Heap of size K (requires O(K) space).",
      "Using QuickSelect when streaming inputs require continuous updates (Heap handles streaming dynamically in O(log K)).",
      "Comparator ordering: in Java `(a, b) -> b - a` can cause integer underflow on negative numbers; use `Integer.compare(b, a)`."
    ]
  },
  {
    id: "pattern-15",
    num: "15",
    title: "Two Heaps (Continuous Running Median) Pattern",
    videoFeatured: false,
    category: "heaps",
    difficulty: "Hard",
    frequency: "High (FAANG 88%)",
    tagline: "Balance a Max-Heap and Min-Heap to query the running median of a data stream in O(1) time.",
    mentalModel: "The median divides any sorted sequence into two equal halves: the smaller half and the larger half. We store the smaller half in a Max-Heap (so its largest value is immediately accessible at the root) and the larger half in a Min-Heap (so its smallest value is at the root). By keeping their sizes balanced within 1 element, the median is always at the top of one or both heaps.",
    triggerKeywords: [
      "Find median from data stream",
      "Sliding Window Median",
      "Continuously find middle element of incoming numbers",
      "Two heaps balancing"
    ],
    variations: [
      {
        name: "Streaming Median",
        desc: "Max-heap holds lower half, Min-heap holds upper half. Max-heap size == Min-heap size (even) or Max-heap size == Min-heap size + 1 (odd)."
      },
      {
        name: "Sliding Window Median",
        desc: "Add two-heap balancing with lazy deletion or hash-map tracking to remove elements leaving the sliding window."
      }
    ],
    steps: [
      { title: "Initialize Two Heaps", desc: "`PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder()); PriorityQueue<Integer> minHeap = new PriorityQueue<>();`." },
      { title: "Insert New Element", desc: "If `maxHeap.isEmpty() || num <= maxHeap.peek()`, add to `maxHeap`; else add to `minHeap`." },
      { title: "Rebalance Sizes", desc: "Ensure `maxHeap` size is either equal to `minHeap` size or has exactly 1 more element." },
      { title: "Calculate Median in O(1)", desc: "If odd total count: return `maxHeap.peek()`. If even: return `(maxHeap.peek() + minHeap.peek()) / 2.0`." }
    ],
    asciiDiagram: `
Two Heaps Running Median Architecture:
  Data Stream: 1, 5, 2, 8, 4

     Lower Half (Max-Heap)          Upper Half (Min-Heap)
           [ 2 ]                           [ 5 ]
          /     \\                         /
       [ 1 ]    [ 4 ]                  [ 8 ]

  Max-Heap Root = 4 (Largest of lower half)
  Min-Heap Root = 5 (Smallest of upper half)
  Odd Count (3 vs 2 elements) ==> Median is Max-Heap Root = 4 in O(1)!
`,
    templates: {
      java: `public class MedianFinder {
    private PriorityQueue<Integer> maxHeap; // Lower half
    private PriorityQueue<Integer> minHeap; // Upper half

    public MedianFinder() {
        maxHeap = new PriorityQueue<>(Collections.reverseOrder());
        minHeap = new PriorityQueue<>();
    }

    public void addNum(int num) {
        if (maxHeap.isEmpty() || num <= maxHeap.peek()) {
            maxHeap.offer(num);
        } else {
            minHeap.offer(num);
        }

        // Balance heaps: maxHeap can have at most 1 more element than minHeap
        if (maxHeap.size() > minHeap.size() + 1) {
            minHeap.offer(maxHeap.poll());
        } else if (minHeap.size() > maxHeap.size()) {
            maxHeap.offer(minHeap.poll());
        }
    }

    public double findMedian() {
        if (maxHeap.size() > minHeap.size()) {
            return maxHeap.peek();
        }
        return (maxHeap.peek() + (double)minHeap.peek()) / 2.0;
    }
}`,
      cpp: `class MedianFinder {
    priority_queue<int> maxHeap; // lower half
    priority_queue<int, vector<int>, greater<int>> minHeap; // upper half
public:
    void addNum(int num) {
        if (maxHeap.empty() || num <= maxHeap.top()) maxHeap.push(num);
        else minHeap.push(num);

        if (maxHeap.size() > minHeap.size() + 1) {
            minHeap.push(maxHeap.top()); maxHeap.pop();
        } else if (minHeap.size() > maxHeap.size()) {
            maxHeap.push(minHeap.top()); minHeap.pop();
        }
    }
    double findMedian() {
        if (maxHeap.size() > minHeap.size()) return maxHeap.top();
        return (maxHeap.top() + minHeap.top()) / 2.0;
    }
};`,
      python: `import heapq

class MedianFinder:
    def __init__(self):
        self.max_heap = [] # lower half (negated)
        self.min_heap = [] # upper half

    def addNum(self, num: int) -> None:
        if not self.max_heap or num <= -self.max_heap[0]:
            heapq.heappush(self.max_heap, -num)
        else:
            heapq.heappush(self.min_heap, num)

        if len(self.max_heap) > len(self.min_heap) + 1:
            heapq.heappush(self.min_heap, -heapq.heappop(self.max_heap))
        elif len(self.min_heap) > len(self.max_heap):
            heapq.heappush(self.max_heap, -heapq.heappop(self.min_heap))

    def findMedian(self) -> float:
        if len(self.max_heap) > len(self.min_heap):
            return -self.max_heap[0]
        return (-self.max_heap[0] + self.min_heap[0]) / 2.0`,
      javascript: `// Two Heaps implementation in JS
class MedianFinder {
    constructor() {
        this.arr = [];
    }
    addNum(num) {
        // Binary insertion keeps arr sorted in O(N)
        let low = 0, high = this.arr.length;
        while (low < high) {
            let mid = (low + high) >> 1;
            if (this.arr[mid] < num) low = mid + 1;
            else high = mid;
        }
        this.arr.splice(low, 0, num);
    }
    findMedian() {
        const mid = Math.floor(this.arr.length / 2);
        if (this.arr.length % 2 !== 0) return this.arr[mid];
        return (this.arr[mid - 1] + this.arr[mid]) / 2;
    }
}`
    },
    dryRun: {
      problem: "Stream inputs: 3, 1, 5, 4",
      headers: ["Incoming", "Max-Heap (Lower)", "Min-Heap (Upper)", "Balance State", "Current Median"],
      rows: [
        ["3", "[3]", "[]", "1 vs 0", "3.0"],
        ["1", "[1, 3] -> rebalance", "[3]", "1 vs 1 (even)", "(1 + 3) / 2 = 2.0"],
        ["5", "[1], [3, 5]", "[1, 3], [5]", "2 vs 1", "3.0"],
        ["4", "[1, 3], [4, 5]", "[1, 3], [4, 5]", "2 vs 2 (even)", "(3 + 4) / 2 = 3.5"]
      ]
    },
    complexity: {
      best: "O(1) findMedian",
      average: "O(log N) addNum",
      worst: "O(log N) addNum",
      auxSpace: "O(N) storing stream"
    },
    benchmarkProblems: [
      { title: "Find Median from Data Stream", id: "heap_6", diff: "hard" },
      { title: "Sliding Window Median", id: "heap_7", diff: "hard" }
    ],
    pitfalls: [
      "Integer overflow: doing `(a + b) / 2` when `a + b > Integer.MAX_VALUE`. Use `a + (b - a) / 2.0` or cast to `double`.",
      "Off-by-one balance: allowing `maxHeap` to grow more than 1 element larger than `minHeap`.",
      "Inserting into wrong heap initially before rebalancing."
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { PATTERNS_11_TO_15 };
}
